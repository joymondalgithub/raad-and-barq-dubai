import Image from "next/image";
import { BRAND_LOGO } from "@/data/siteData";

type LogoPlacement = "header" | "drawer" | "footer" | "topbar";

interface BrandLogoProps {
  placement?: LogoPlacement;
}

const PLACEMENT_STYLES = {
  topbar: {
    src: BRAND_LOGO.darkSrc,
    wrapper: "inline-flex shrink-0 select-none items-center overflow-visible",
    img: "h-5 w-auto shrink-0 select-none object-contain sm:h-6",
    sizes: "64px",
    priority: true,
  },
  header: {
    src: BRAND_LOGO.src,
    wrapper: "inline-flex shrink-0 select-none items-center overflow-visible",
    img: "h-12 w-auto shrink-0 select-none object-contain sm:h-14",
    sizes: "(max-width: 640px) 160px, 240px",
    priority: true,
  },
  drawer: {
    src: BRAND_LOGO.src,
    wrapper: "inline-flex shrink-0 select-none items-center overflow-visible",
    img: "h-12 w-auto shrink-0 select-none object-contain",
    sizes: "180px",
    priority: false,
  },
  footer: {
    src: BRAND_LOGO.darkSrc,
    wrapper: "inline-flex shrink-0 select-none items-center overflow-visible",
    img: "h-16 w-auto shrink-0 select-none object-contain sm:h-[72px]",
    sizes: "(max-width: 640px) 220px, 280px",
    priority: false,
  },
} as const;

export function BrandLogo({ placement = "header" }: BrandLogoProps) {
  const styles = PLACEMENT_STYLES[placement];

  return (
    <span className={styles.wrapper}>
      <Image
        src={styles.src}
        alt={BRAND_LOGO.alt}
        width={BRAND_LOGO.width}
        height={BRAND_LOGO.height}
        sizes={styles.sizes}
        priority={styles.priority}
        unoptimized
        draggable={false}
        className={styles.img}
      />
    </span>
  );
}
