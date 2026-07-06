import HeroBanner from "@/components/home/HeroBanner";
import PlatformCards from "@/components/home/PlatformCards";
import CategorySection from "@/components/home/CategorySection";

export default function HomePage() {
  return (
    <>
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-5 pt-3 md:pt-4">
        <HeroBanner />
      </div>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 pb-16">
        <PlatformCards />
        <CategorySection />
      </div>
    </>
  );
}
