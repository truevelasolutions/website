type Props = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export default function Card({ children, className = "", hover = true }: Props) {
  return (
    <div
      className={`rounded-2xl border border-dark-border bg-dark-card p-6 md:p-8 ${
        hover
          ? "transition-all duration-300 hover:border-gray-600 hover:shadow-[0_0_30px_rgba(208,255,113,0.05)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
