type Props = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export default function Card({ children, className = "", hover = true }: Props) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white p-6 md:p-8 ${
        hover
          ? "transition-all duration-300 hover:border-gray-300 hover:shadow-lg hover:shadow-gray-200/50"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
