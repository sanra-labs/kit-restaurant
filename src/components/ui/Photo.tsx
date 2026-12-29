import Image from "next/image";
import type { Photo as PhotoData } from "@/content/site";

export function Photo({
  photo,
  sizes,
  className = "",
  priority = false,
}: {
  photo: PhotoData;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={`object-cover ${className}`}
    />
  );
}
