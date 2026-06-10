import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { DarkModeBtn } from "./darkmode-btn";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    {
      name: "Manga News",
      path: "/news",
    },
    {
      name: "Animes",
      path: "/animes",
    },
    {
      name: "Manga",
      path: "/market",
    },
    {
      name: "Contact",
      path: "/contact-us",
    },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="h-20 flex items-center justify-between">
            <Link
              to="/"
              className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-100 transition-transform hover:scale-105"
            >
              <span className="text-red-700">/</span>Idear
            </Link>
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-zinc-700 dark:text-zinc-300 font-medium transition-colors hover:text-red-700 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-red-700 after:transition-all hover:after:w-full"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to="/cart"
                className="p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <ShoppingCart size={22} />
              </Link>

              <DarkModeBtn />
            </div>
            {/* Mobile Actions */}
            <div className="flex items-center gap-4 lg:hidden">
              <DarkModeBtn />

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-zinc-800 dark:text-zinc-100"
              >
                {isOpen ? <X size={32} /> : <Menu size={32} />}
              </button>
            </div>
          </nav>
        </div>
      </div>
      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-20 left-0 w-full transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-xl">
          <div className="flex flex-col items-center gap-8 py-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-zinc-700 dark:text-zinc-300 hover:text-red-700 transition"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:text-red-700 transition"
            >
              <ShoppingCart size={24} />
              <span>Cart</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
