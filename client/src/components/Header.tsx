import { useState } from "react";
import { Link } from "wouter";
import { ShoppingBag, Menu, X, Globe } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

export function Header() {
  const { cartItemCount } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

  const navItems = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.collections"), href: "/collections" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
    { label: "Files", href: "/files" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img
              src="/manus-storage/aura-logo_339529bd.png"
              alt="Aura Wear"
              className="w-8 h-8"
            />
            <span className="font-display text-xl font-semibold text-foreground tracking-wide">
              AURA WEAR
            </span>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                {item.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Language Toggle */}
          <div className="relative">
            <button
              onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors flex items-center gap-1"
              title="Change language"
            >
              <Globe className="w-5 h-5 text-foreground" />
              <span className="text-sm font-medium text-foreground hidden sm:inline">
                {language.toUpperCase()}
              </span>
            </button>
            {languageMenuOpen && (
              <div className="absolute right-0 mt-0 bg-white border border-border rounded-lg shadow-lg z-50">
                <button
                  onClick={() => {
                    setLanguage("en");
                    setLanguageMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 text-sm ${
                    language === "en"
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    setLanguage("pt");
                    setLanguageMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 text-sm ${
                    language === "pt"
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  Português
                </button>
              </div>
            )}
          </div>

          {/* Cart Icon */}
          <Link href="/cart">
            <a className="relative inline-flex items-center justify-center w-10 h-10 hover:bg-secondary rounded-lg transition-colors duration-200">
              <ShoppingBag className="w-5 h-5 text-foreground" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1 -translate-y-1">
                  {cartItemCount}
                </span>
              )}
            </a>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-white">
          <div className="container py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
