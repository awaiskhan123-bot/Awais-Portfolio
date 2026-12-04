import { useState } from 'react';

/* Image with a graceful fallback if the file is missing */
export default function Img({ src, alt, className = '', fallback = '', ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <span>{fallback || alt.slice(0, 2)}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
