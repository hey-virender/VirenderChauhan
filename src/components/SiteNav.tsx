import Link from "next/link";
import { twMerge } from "tailwind-merge";

// Same pill navigation as the homepage header, but with real links so it
// works on pages other than "/".
const items = [
  { title: "Home", href: "/" },
  { title: "Projects", href: "/#projects" },
  { title: "About", href: "/#about" },
  { title: "Contact", href: "#contact" },
];

export const SiteNav = ({ active }: { active?: string }) => {
  return (
    <div className="flex justify-center items-center fixed top-3 w-full z-50">
      <nav className="flex gap-1 p-0.5 border border-white/15 rounded-full bg-white/10 backdrop-blur">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className={twMerge(
              "nav-item",
              active === item.title && "bg-white text-gray-950 hover:bg-white hover:text-gray-950",
            )}
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default SiteNav;
