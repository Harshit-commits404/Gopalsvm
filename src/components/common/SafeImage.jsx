import { useState } from "react";

export default function SafeImage({
  src,
  alt,
  fallbackText = "",
  className = "",
  wrapperClassName = "",
  eager = false,
  ...imgProps
}) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    const initials = (fallbackText || alt || "GSVM")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");

    return (
      <div
        className={`flex items-center justify-center bg-[#eedcc6] text-[#7c2d12] font-heading font-semibold select-none ${wrapperClassName} ${className}`}
        aria-label={alt}
      >
        <span className="text-lg tracking-wider">{initials || "GSVM"}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={className}
      {...imgProps}
    />
  );
}
