type Props = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export default function SectionWrapper({ children, className = "", id }: Props) {
  return (
    <section id={id} className={`px-4 py-20 md:px-8 md:py-28 lg:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
