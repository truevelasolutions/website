import Image from "next/image";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Case Study", href: "#projects" },
  { label: "Careers", href: "#" },
];

const support = [
  { label: "FAQ", href: "#faq" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Blog", href: "#blog" },
];

const social = [
  { label: "Instagram", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Linkedin", href: "#" },
  { label: "Youtube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="px-4 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto max-w-7xl">
        {/* Top section */}
        <div className="space-y-10 lg:grid lg:grid-cols-4 lg:gap-12 lg:space-y-0">
          {/* Brand */}
          <div>
            <Image
              src="/images/Black_TRUEVELA_logo-01.jpg.jpeg"
              alt="Truevela"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-gray-500">
              Optimize your success with our ROI-driven digital marketing
              agency.
            </p>
            <a
              href="mailto:hi@truevela.com"
              className="mt-5 inline-block rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-gray-800"
            >
              hi@truevela.com
            </a>
          </div>

          {/* Links & Support — side by side on mobile, separate cols on lg */}
          <div className="grid grid-cols-2 gap-8 lg:contents">
            {/* Links */}
            <div>
              <h4 className="mb-5 font-heading text-lg font-semibold text-foreground">
                Links
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="mb-5 font-heading text-lg font-semibold text-foreground">
                Support
              </h4>
              <ul className="space-y-3">
                {support.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="mb-5 font-heading text-lg font-semibold text-foreground">
              Social Media
            </h4>
            <ul className="space-y-3">
              {social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Large text */}
        <div className="mt-16 overflow-hidden md:mt-24">
          <p className="font-heading py-6 text-center text-6xl font-bold leading-none text-foreground sm:text-7xl md:text-8xl lg:text-[9rem]">
            Truevela Solutions
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-gray-300/60 py-6">
          <p className="text-center text-sm text-gray-500">
            Copyright: &copy; {new Date().getFullYear()} TRUEVELA. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
