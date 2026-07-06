import ServicesHeader from "@/components/services/ServicesHeader";
import ServicesFooter from "@/components/services/ServicesFooter";

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <ServicesHeader />
      <main className="flex-1">{children}</main>
      <ServicesFooter />
    </div>
  );
}
