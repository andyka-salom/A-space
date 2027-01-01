import Image from 'next/image'

/** Foto yang mengisi bingkainya. Atur rasio/tinggi lewat `className`. */
export default function Photo({ photo, sizes, eager = false, className = '', ...props }) {
  return (
    <div {...props} className={`relative overflow-hidden bg-stone ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        className="object-cover"
      />
    </div>
  )
}
