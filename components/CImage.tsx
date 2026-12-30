import Image from 'next/image'

interface CImageProps {
  src: string
  caption: string
  height?: number
  width?: number
}

export default function CImage({ src, caption, width = 1200, height = 630 }: CImageProps) {
  return (
    <figure>
      <Image
        loading="lazy"
        alt={caption}
        src={src}
        width={width}
        height={height}
        className="h-auto w-full border border-line"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
