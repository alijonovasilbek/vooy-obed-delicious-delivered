import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

interface HeaderProps {
  /** Hero rasmi bo'lmagan sahifalar uchun doim oq fon */
  solid?: boolean;
  /** Buyurtma tugmasini yashirish (masalan, Menyu sahifasida) */
  hideOrder?: boolean;
}

const Header = ({ solid = false, hideOrder = false }: HeaderProps) => {
  const [scrolledDown, setScrolled] = useState(false);
  const scrolled = solid || scrolledDown;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Afzalliklar", href: "/#features" },
    { label: "Menyu", href: "/menu" },
    ...(hideOrder ? [] : [{ label: "Buyurtma", href: "/#contact" }]),
    { label: "FAQ", href: "/#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 will-change-transform py-3 ${
        scrolled ? "glass-strong shadow-lg" : "glass-dark"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <img
            src="/logo.png"
            alt="Vooy Obed"
            className="w-9 h-9 rounded-full object-cover"
          />
          <span className={scrolled ? "text-foreground" : "text-primary-foreground"}>
            <span className="text-primary">Vooy</span> Obed
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                scrolled ? "text-foreground" : "text-primary-foreground/90"
              }`}
            >
              {l.label}
            </Link>
          ))}
          {!hideOrder && (
            <Link
              to="/#contact"
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Buyurtma
            </Link>
          )}
        </nav>

        <button
          className={`md:hidden ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden glass-strong mt-2 mx-4 rounded-2xl p-6 animate-scale-in">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-foreground font-medium hover:text-primary transition-colors"
            >
              {l.label}
            </Link>
          ))}
          {!hideOrder && (
            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className="block mt-4 bg-primary text-primary-foreground text-center px-5 py-3 rounded-full font-semibold"
            >
              Buyurtma
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
