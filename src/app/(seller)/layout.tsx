import SellerHeader from "@/components/seller/SellerHeader";
import SellerFooter from "@/components/seller/SellerFooter";

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SellerHeader />
      <main className="flex-1">{children}</main>
      <SellerFooter />
    </div>
  );
}
