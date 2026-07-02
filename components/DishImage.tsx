import Image from "next/image";

export default function DishImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`dish-vignette relative overflow-hidden bg-dish ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(min-width: 768px) 33vw, 50vw"}
        priority={priority}
        className="dish-image object-cover"
      />
    </div>
  );
}
