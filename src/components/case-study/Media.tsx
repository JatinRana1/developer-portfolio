import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { figure } from "@/lib/projects/schema.mjs";
import type { Figure } from "@/lib/projects";
import { Enlarge } from "./Controls";

export function ScreenshotViewer({ explanation, ...props }: Figure & { explanation?: string }) {
  const { src, width, height, alt, caption } = figure.parse(props);
  if (!existsSync(join(process.cwd(), "public", src))) throw Error(`Missing media: ${src}`);
  const image = (
    <Image src={src} width={width} height={height} alt={alt}
      className="h-auto w-full rounded-control border border-divider" sizes="(min-width: 1024px) 880px, 100vw" />
  );
  return (
    <figure className="my-7">
      {image}
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 text-sm text-muted">
        <a href={src} className="underline underline-offset-4">{caption || "Original image"}</a>
        <Enlarge title={caption || alt}>
          <Image src={src} width={width} height={height} alt={alt} unoptimized />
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
    <div className="grid gap-x-5 sm:grid-cols-2">
      {images.map((image) => <ScreenshotViewer key={image.src} {...image} />)}
    </div>
  );
}
