import Image from "next/image";

interface BrowserPreviewFrameProps {
  src: string;
  alt: string;
  label: string;
  accentColor?: string;
}

export function BrowserPreviewFrame({
  src,
  alt,
  label,
  accentColor = "#f9570e",
}: BrowserPreviewFrameProps) {
  return (
    <div className="w-full border border-lumora-border bg-white overflow-hidden">
      {/* Minimal browser chrome */}
      <div className="h-8 px-3.5 bg-lumora-charcoal flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
        </div>
        <span className="text-xs font-medium tracking-wide text-white/80 truncate">
          {label}
        </span>
        <span className="w-8" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] w-full bg-lumora-cream overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
