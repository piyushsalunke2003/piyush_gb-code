import FoodHeader from "@/components/food/FoodHeader";
import FoodFooter from "@/components/food/FoodFooter";

export default function FoodLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <FoodHeader />
      <main className="flex-1">{children}</main>
      <FoodFooter />
    </div>
  );
}
