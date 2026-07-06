import ERupeeHeader from "@/components/erupee/ERupeeHeader";
import ERupeeFooter from "@/components/erupee/ERupeeFooter";

export default function ERupeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <ERupeeHeader />
      <main className="flex-1">{children}</main>
      <ERupeeFooter />
    </div>
  );
}
