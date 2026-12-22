import Image, { type ImageProps } from "next/image";

type ImageWithFallbackProps = Omit<ImageProps, "src" | "onError"> & {
  src: string;
};

export function ImageWithFallback({ src, alt, ...props }: ImageWithFallbackProps) {
  return <Image {...props} src={src} alt={alt} />;
}
