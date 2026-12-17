import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/where-to-buy", label: "Where to Buy" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }
];

const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apron";
const bar = "block h-0.5 w-6 rounded-full bg-crust transition-all duration-300";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.classList.add("max-md:overflow-hidden");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("max-md:overflow-hidden");
    };
  }, [open]);

  return (
    <header id="nav_header" className="sticky top-0 z-50">
      <nav id="nav_main" className="relative w-full" aria-label="Main">
        <div id="nav_bar" data-scrolled={scrolled} className="w-full p-4">
          <div className={`mx-auto flex max-w-6xl items-center gap-4 ${isHome ? "justify-end" : "justify-between"}`}>
            {!isHome && (
              <Link to="/" className={`flex items-center gap-3 rounded-full ${ring}`} aria-label="Hannah's Corner Bakery home">
                <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#170f13] bg-[#f1f6ff] md:h-12 md:w-12">
                  <img
                    src="/img/hannah.avif"
                    alt=""
                    className="absolute inset-0 h-full w-full origin-[50%_25%] scale-110 object-cover"
                  />
                </span>
                <span className="font-display hidden text-xl text-crust sm:inline md:text-2xl">
                  Hannah&rsquo;s Corner Bakery
                </span>
              </Link>
            )}

            <ul className="hidden items-center gap-2 md:flex">
              {links.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `block rounded px-3 py-2 text-xl uppercase transition-colors ${ring} ${isActive ? "text-apron" : "text-crust hover:text-apron"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`-mr-2 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full md:hidden ${ring}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className={`${bar} ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`${bar} ${open ? "scale-x-0 opacity-0" : ""}`} />
              <span className={`${bar} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
        <div id="nav_menu">
          <div
            id="mobile-menu"
            inert={!open}
            className={`absolute inset-x-0 top-full grid transition-[grid-template-rows] duration-300 md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] shadow-none"
              }`}
          >
            <ul className="overflow-hidden px-5">
              {links.map(({ to, label, end }, i) => (
                <li key={to} className={i < links.length - 1 ? "border-b border-crust/10" : ""}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `block uppercase py-4 text-3xl transition-colors ${ring} ${isActive ? "text-apron" : "text-crust hover:text-apron"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
