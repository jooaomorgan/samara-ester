import { useState } from "react";
import type { ProductImage as ProductImageType } from "../../types/catalog";
import { CherryMark } from "./Logo";

export function ExampleBadge({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span
      data-testid="example-badge"
      className={`badge-pill ${
        dark
          ? "border-gold/45 bg-[#22000F]/92 text-blossom"
          : "border-cherry/25 bg-[#FAF7F2]/95 text-cherry shadow-sm"
      } ${className}`}
      title="Produto provisório, usado só para montar a loja"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      Exemplo
    </span>
  );
}

interface ProductImageProps {
  image: ProductImageType;
  priority?: boolean;
  className?: string;
  sizes?: string;
  showLabel?: boolean;
}

const isLightTint = (hex: string) => {
  const clean = hex.replace("#", "");
  const n = parseInt(clean.length === 6 ? clean : "4a0f2b", 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
};

export function ProductImage({
  image,
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 25vw, 50vw",
  showLabel = true,
}: ProductImageProps) {
  const [imgError, setImgError] = useState(false);

  if (image.src && !imgError) {
    return (
      <img
        src={image.src}
        alt={image.alt}
        width={800}
        height={1000}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => setImgError(true)}
        className={`block aspect-[4/5] h-auto w-full object-cover ${className}`}
      />
    );
  }

  const light = isLightTint(image.tint);
  const tone = light ? "text-ink/80" : "text-cream/88";
  const frameBorder = light ? "border-ink/12" : "border-cream/15";
  const glowColor = light ? "rgba(255,255,255,0.48)" : "rgba(232,180,192,0.22)";

  return (
    <div
      role="img"
      aria-label={image.alt}
      data-testid="product-image-placeholder"
      className={`relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden ${tone} ${className}`}
      style={{
        backgroundColor: image.tint,
        backgroundImage: `radial-gradient(circle at 50% 34%, ${glowColor} 0%, transparent 58%), radial-gradient(ellipse at 50% 100%, rgba(28, 0, 12, 0.36) 0%, transparent 72%), linear-gradient(160deg, color-mix(in oklch, ${image.tint} 65%, white) 0%, color-mix(in oklch, ${image.tint} 88%, #1c000c) 100%)`,
      }}
    >
      <div className={`pointer-events-none absolute inset-3 border ${frameBorder}`} aria-hidden="true" />
      <div className="pointer-events-none flex flex-col items-center gap-2 text-center">
        <CherryMark className="h-14 w-14 opacity-85 sm:h-16 sm:w-16" />
        <span className="h-px w-8 bg-current opacity-30" aria-hidden="true" />
      </div>
      {showLabel && (
        <span className="absolute inset-x-4 bottom-4 text-center text-[0.58rem] uppercase tracking-[0.22em] opacity-75">
          Peça de exemplo · Vitrine Fase 1
        </span>
      )}
    </div>
  );
}
