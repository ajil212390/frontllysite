import Image from "next/image";

interface BrandLockupProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function BrandLockup({ variant = "light", size = "md" }: BrandLockupProps) {
  const isDark = variant === "dark";
  const imgSize = size === "sm" ? 32 : 38;

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <Image
        src="/images/frontlly-mark.png"
        alt="Frontlly Infotech ribbon logo mark"
        width={imgSize}
        height={imgSize}
        priority
        className="shrink-0 object-contain drop-shadow-[0_4px_12px_rgba(0,180,255,0.28)]"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight sm:text-xl ${
            isDark ? "text-white" : "text-[#071126]"
          }`}
        >
          Frontlly
        </span>
        <span
          className={`mt-0.5 text-[9.5px] font-bold tracking-[0.2em] uppercase ${
            isDark ? "text-sky-300/85" : "text-[#4E5D78]"
          }`}
        >
          Infotech Pvt. Ltd.
        </span>
      </span>
    </span>
  );
}
