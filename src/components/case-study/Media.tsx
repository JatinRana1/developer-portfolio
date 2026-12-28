import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { figure } from "@/lib/projects/schema.mjs";
import type { Figure } from "@/lib/projects";
import { Enlarge } from "./Controls";

export function ScreenshotViewer({ explanation, gallery, eager, ...props }: Figure & { explanation?: string; gallery?: boolean; eager?: boolean }) {
  const { src, width, height, alt, caption } = figure.parse(props);
  if (!existsSync(join(process.cwd(), "public", src))) throw Error(`Missing media: ${src}`);
  const image = (
    <Image src={src} width={width} height={height} alt={alt}
      className="h-auto w-full rounded-control border border-divider" fetchPriority={eager ? "high" : undefined} loading={eager ? "eager" : "lazy"}
      sizes={eager ? "(min-width: 1264px) 1200px, 100vw" : gallery
        ? "(min-width: 1024px) 454px, (min-width: 640px) 48vw, 100vw"
        : "(min-width: 1024px) 928px, 100vw"} />
  );
  return (
    <figure className="my-7">
      {explanation && height > width * 1.5 ? (
        <div className="diagram-scroll" role="region" aria-label={alt} tabIndex={0}>{image}</div>
      ) : image}
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 text-sm text-muted">
        {explanation && height > width * 1.5 && <span className="w-full text-xs">Scroll inside the diagram to follow the full flow.</span>}
        <a href={src} className="underline underline-offset-4">{caption || "Original image"}</a>
        <Enlarge title={caption || alt}>
          <Image src={src} width={width} height={height} alt={alt} unoptimized style={{ "--native-width": width + "px" } as React.CSSProperties} />
          {caption && <p>{caption}</p>}
          {explanation && <p>{explanation}</p>}
        </Enlarge>
      </figcaption>
    </figure>
  );
}

type Diagram = Omit<Figure, "caption"> & { title: string; explanation: string };

export function DiagramViewer({ title, explanation, ...image }: Diagram) {
  if (!image.src.endsWith(".svg") || !explanation || !title) throw Error("Expected SVG, diagram title and explanation");
  return (
    <div>
      <ScreenshotViewer {...image} caption={title} explanation={explanation} />
      <p>{explanation}</p>
    </div>
  );
}

export function ImageGallery({ images }: { images: Figure[] }) {
  return (
    <div className="gallery grid gap-x-5 sm:grid-cols-2">
      {images.map((image) => <ScreenshotViewer gallery key={image.src} {...image} />)}
    </div>
  );
}
