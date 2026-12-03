import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoProps = {
  name: string; // file name in public/logos, without .svg
  isMono?: boolean;
  tint?: string;
  className?: string;
};

// A brand logo from public/logos. Decorative: the visible text next to it names the brand.
// Single-colour logos are drawn as a mask so they follow the text colour (or a brand tint)
// and stay visible on dark and light backgrounds alike.
export function Logo({ name, isMono = false, tint, className }: LogoProps) {
  const src = `/logos/${name}.svg`;

  if (isMono) {
    const style = { "--logo": `url(${src})`, backgroundColor: tint ?? "currentColor" } as React.CSSProperties;
    return <span aria-hidden="true" className={cn("logo-mask inline-block", className)} style={style} />;
  }

  return <Image src={src} alt="" width={40} height={40} aria-hidden="true" className={className} />;
}
