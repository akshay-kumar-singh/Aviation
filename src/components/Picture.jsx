const files = import.meta.glob('../assets/images/*.{avif,webp}', { eager: true, query: '?url', import: 'default' })

export const imageUrl = (file) => files[`../assets/images/${file}`]

export const srcSet = (name, widths, type) => widths.map((width) => `${imageUrl(`${name}-${width}.${type}`)} ${width}w`).join(', ')

export default function Picture({ name, widths, sizes, alt, ratio, children, ...img }) {
  const largest = Math.max(...widths)
  return (
    <picture>
      {children}
      <source type="image/avif" srcSet={srcSet(name, widths, 'avif')} sizes={sizes} />
      <img
        src={imageUrl(`${name}-${largest}.webp`)}
        srcSet={srcSet(name, widths, 'webp')}
        sizes={sizes}
        alt={alt}
        width={largest}
        height={Math.round(largest / ratio)}
        decoding="async"
        {...img}
      />
    </picture>
  )
}
