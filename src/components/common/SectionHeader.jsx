export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action = null,
  align = "left",
  dark = false,
}) {
  const isCentered = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? "mx-auto max-w-2xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCentered ? "space-y-2" : "max-w-2xl space-y-2"}>
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase ${
              dark ? "text-[#fbbf24]" : "text-[#d9530f]"
            }`}
          >
            <span
              className={`h-px w-5 ${
                dark ? "bg-[#fbbf24]" : "bg-[#d9530f]"
              }`}
            />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2
          className={`font-display text-2xl leading-snug font-extrabold tracking-tight sm:text-3xl ${
            dark ? "text-white" : "text-[#231610]"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`text-sm leading-relaxed sm:text-base ${
              dark ? "text-[#eedcc6]" : "text-[#5c4638]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
