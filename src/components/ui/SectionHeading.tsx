type Props = {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  badge,
  title,
  description,
  align = "center",
}: Props) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`mb-12 max-w-2xl md:mb-16 ${alignment}`}>
      {badge && (
        <span className="mb-4 inline-block rounded-full border border-dark-border bg-dark-card px-4 py-1.5 text-xs font-medium tracking-wider text-lime uppercase">
          {badge}
        </span>
      )}
      <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-gray-400 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
