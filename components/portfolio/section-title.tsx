interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

const alignClassMap: Record<NonNullable<SectionTitleProps["align"]>, string> = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

export default function SectionTitle({
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`mb-12 flex flex-col gap-5 ${alignClassMap[align]} ${className}`}>
      <div>
        <h2 className="text-5xl font-black leading-none tracking-tight md:text-6xl">
          {title}
        </h2>
        <div className="mt-3 h-1 w-14 rounded-full bg-black/75" />
      </div>

      {subtitle ? (
        <p className="max-w-xl text-base leading-7 text-black/70 md:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}
