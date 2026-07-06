import Link from "next/link";

type LogoProps = {
  accentColor?: string;
};

export default function Logo({ accentColor = "text-green-700" }: LogoProps) {
  return (
    <Link href="/" className="flex-shrink-0 flex items-center gap-1.5">
      <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
        <span className="text-white font-bold text-sm">GB</span>
      </div>
      <div className="hidden sm:block">
        <span className={`${accentColor} font-bold text-lg leading-none`}>
          Global
        </span>
        <span className="text-gray-800 font-bold text-lg leading-none">
          Baniya
        </span>
      </div>
    </Link>
  );
}
