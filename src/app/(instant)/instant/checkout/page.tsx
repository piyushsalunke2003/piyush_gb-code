"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Phone,
  Wallet,
} from "lucide-react";
import { useInstantCartStore } from "@/stores/useInstantCartStore";
import { getInstantBill } from "@/components/instant/InstantCartDrawer";
import type { InstantCartItem } from "@/stores/useInstantCartStore";

type CheckoutForm = {
  fullName: string;
  phone: string;
  house: string;
  area: string;
  instructions: string;
  addressType: "Home" | "Work" | "Other";
};

type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

const initialForm: CheckoutForm = {
  fullName: "",
  phone: "",
  house: "",
  area: "",
  instructions: "",
  addressType: "Home",
};

const EMPTY_CHECKOUT_ITEMS: InstantCartItem[] = [];

function formatAmount(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function validateCheckoutForm(form: CheckoutForm) {
  const errors: CheckoutErrors = {};
  const phoneDigits = form.phone.replace(/\D/g, "");
  const normalizedPhone =
    phoneDigits.length === 12 && phoneDigits.startsWith("91")
      ? phoneDigits.slice(2)
      : phoneDigits;

  if (form.fullName.trim().length < 2) {
    errors.fullName = "Enter the recipient's full name.";
  }

  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = "Enter a valid 10 digit mobile number.";
  }

  if (form.house.trim().length < 2) {
    errors.house = "Enter house, flat, floor, or building details.";
  }

  if (form.area.trim().length < 3) {
    errors.area = "Enter apartment, road, area, or locality.";
  }

  return errors;
}

function InstantCheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const storeId = searchParams.get("storeId");
  const cartsByStore = useInstantCartStore((s) => s.cartsByStore);
  const cart = storeId ? cartsByStore[storeId] : null;
  const clearCart = useInstantCartStore((s) => s.clearCart);
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const items = cart ? cart.items : EMPTY_CHECKOUT_ITEMS;
  const bill = useMemo(() => getInstantBill(items), [items]);

  useEffect(() => {
    if (placed) return;
    if (!storeId || items.length === 0) {
      router.replace("/instant");
    }
  }, [items.length, placed, router, storeId]);

  const updateField = <Field extends keyof CheckoutForm>(
    field: Field,
    value: CheckoutForm[Field]
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handlePlaceOrder = () => {
    const nextErrors = validateCheckoutForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!storeId) return;

    clearCart(storeId);
    setPlaced(true);
  };

  if (placed) {
    return (
      <div className="mx-auto flex max-w-[560px] flex-col items-center px-4 py-16 text-center">
        <CheckCircle2 className="mb-4 h-16 w-16 text-[#0C831F]" />
        <h1 className="text-2xl font-bold text-[#1C1C1C]">Order placed</h1>
        <p className="mt-2 text-sm text-gray-500">
          Your instant order is being prepared for quick delivery.
        </p>
        <Link
          href="/instant"
          className="mt-6 rounded-lg bg-[#0C831F] px-6 py-3 text-sm font-bold text-white"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (!storeId || items.length === 0) {
    return (
      <div className="mx-auto flex max-w-[560px] flex-col items-center px-4 py-16 text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <Home className="h-9 w-9 text-[#0C831F]" />
        </div>
        <h1 className="text-2xl font-bold text-[#1C1C1C]">Redirecting</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-6 md:px-6">
      <Link
        href={`/instant/store/${encodeURIComponent(storeId)}`}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0C831F]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to instant
      </Link>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <main className="space-y-4">
          <section className="rounded-lg bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Phone className="h-5 w-5 text-[#0C831F]" />
              <h1 className="text-[18px] font-bold text-[#1C1C1C]">
                Contact details
              </h1>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <input
                  value={form.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  placeholder="Full name"
                  className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0C831F] ${
                    errors.fullName ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.fullName && (
                  <span className="mt-1 block text-[12px] font-medium text-red-500">
                    {errors.fullName}
                  </span>
                )}
              </label>
              <label className="block">
                <input
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="Mobile number"
                  inputMode="tel"
                  maxLength={14}
                  className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0C831F] ${
                    errors.phone ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.phone && (
                  <span className="mt-1 block text-[12px] font-medium text-red-500">
                    {errors.phone}
                  </span>
                )}
              </label>
            </div>
          </section>

          <section className="rounded-lg bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#0C831F]" />
              <h2 className="text-[18px] font-bold text-[#1C1C1C]">
                Delivery address
              </h2>
            </div>
            <div className="grid gap-3">
              <label className="block">
                <input
                  value={form.house}
                  onChange={(event) => updateField("house", event.target.value)}
                  placeholder="House / flat / floor"
                  className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0C831F] ${
                    errors.house ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.house && (
                  <span className="mt-1 block text-[12px] font-medium text-red-500">
                    {errors.house}
                  </span>
                )}
              </label>
              <label className="block">
                <input
                  value={form.area}
                  onChange={(event) => updateField("area", event.target.value)}
                  placeholder="Apartment / road / area"
                  className={`w-full rounded-lg border px-3 py-3 text-sm outline-none focus:border-[#0C831F] ${
                    errors.area ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.area && (
                  <span className="mt-1 block text-[12px] font-medium text-red-500">
                    {errors.area}
                  </span>
                )}
              </label>
              <textarea
                value={form.instructions}
                onChange={(event) =>
                  updateField("instructions", event.target.value)
                }
                placeholder="Delivery instructions"
                rows={3}
                className="resize-none rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#0C831F]"
              />
              <div className="flex gap-2">
                {(["Home", "Work", "Other"] as const).map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => updateField("addressType", label)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                      form.addressType === label
                        ? "border-[#0C831F] bg-green-50 text-[#0C831F]"
                        : "border-gray-200 text-[#363636] hover:border-[#0C831F] hover:text-[#0C831F]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-lg bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Wallet className="h-5 w-5 text-[#0C831F]" />
              <h2 className="text-[18px] font-bold text-[#1C1C1C]">
                Payment method
              </h2>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#0C831F] bg-green-50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0C831F] text-[16px] font-extrabold text-white">
                  e₹
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1C1C1C]">
                    e-₹ wallet
                  </p>
                  <p className="text-xs text-gray-500">
                    Only payment method on GlobalBaniya
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-[12px] font-bold text-[#0C831F]">
                Selected
              </span>
            </div>
          </section>
        </main>

        <aside className="h-fit rounded-lg bg-white p-4 shadow-sm lg:sticky lg:top-24">
          <div className="mb-4 flex items-center gap-2 rounded-lg bg-green-50 p-3">
            <Clock className="h-5 w-5 text-[#0C831F]" />
            <div>
              <p className="text-sm font-bold text-[#1C1C1C]">
                Delivery in 10 minutes
              </p>
              <p className="text-xs text-gray-500">
                Delivery fee is free for now
              </p>
            </div>
          </div>

          <h2 className="mb-3 text-[16px] font-bold text-[#1C1C1C]">
            Order summary
          </h2>
          <div className="mb-4 max-h-[260px] space-y-3 overflow-y-auto">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-3">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-12 w-12 rounded-lg bg-[#F8F8F8] object-contain"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#1C1C1C]">
                    {product.name}
                  </p>
                  <p className="text-[12px] text-gray-500">
                    {quantity} x {formatAmount(product.price)}
                  </p>
                </div>
                <span className="text-[13px] font-bold text-[#1C1C1C]">
                  {formatAmount(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-gray-100 pt-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Items total</span>
              <span>{formatAmount(bill.itemTotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery fee</span>
              <span className="font-semibold text-[#0C831F]">FREE</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Handling charge</span>
              <span>{formatAmount(bill.handlingCharge)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-3 text-[16px] font-bold text-[#1C1C1C]">
              <span>Grand total</span>
              <span>{formatAmount(bill.grandTotal)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            className="mt-5 w-full rounded-lg bg-[#0C831F] px-4 py-3 text-sm font-bold text-white hover:bg-[#0a7119]"
          >
            Pay with e-₹ wallet
          </button>
        </aside>
      </div>
    </div>
  );
}

export default function InstantCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex max-w-[560px] flex-col items-center px-4 py-16 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <Home className="h-9 w-9 text-[#0C831F]" />
          </div>
          <h1 className="text-2xl font-bold text-[#1C1C1C]">Loading checkout</h1>
        </div>
      }
    >
      <InstantCheckoutContent />
    </Suspense>
  );
}
