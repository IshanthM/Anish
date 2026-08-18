/**
 * A labelled, correctly-proportioned stand-in for a photo.
 *
 * Pass `src` + `alt` later and it renders a real <img> instead, so swapping in
 * photography is a one-prop change per slot. Until then it is honestly and
 * visibly a placeholder rather than pretending to be finished artwork.
 *
 * TODO: replace each PlaceholderImage with a real photo (pass src + alt).
 */
export function PlaceholderImage({
  label = 'Photo',
  ratio = '16 / 9',
  src,
  alt,
  className = '',
  rounded = 'md',
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? ''}
        className={`ph ph-${rounded} ${className}`.trim()}
        style={{ aspectRatio: ratio, objectFit: 'cover', width: '100%' }}
      />
    );
  }

  return (
    <div
      className={`ph ph-${rounded} ph-empty ${className}`.trim()}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`Placeholder for ${label}. No photograph has been added yet.`}
    >
      <span className="ph-grid" aria-hidden="true" />
      <span className="ph-label mono" aria-hidden="true">
        {label}
        <span className="ph-ratio">{ratio.replace(/\s/g, '')}</span>
      </span>
    </div>
  );
}
