import CartHubHeader from "@/components/cart/CartHubHeader";

export default function CartHubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <CartHubHeader />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-gray-100 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-4 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} GlobalBaniya Technologies Pvt. Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
