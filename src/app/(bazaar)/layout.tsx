import BazaarHeader from "@/components/bazaar/BazaarHeader";
import BazaarFooter from "@/components/bazaar/BazaarFooter";

export default function BazaarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <BazaarHeader />
      <main className="flex-1">{children}</main>
      <BazaarFooter />
    </div>
  );
}
