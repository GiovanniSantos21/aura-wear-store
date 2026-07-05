import { useState } from "react";
import { Link } from "wouter";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";

export function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    setTimeout(() => {
      toast.success(t("footer.newsletterSuccess"), {
        description: t("footer.newsletterCheck"),
      });
      setEmail("");
      setIsSubscribing(false);
    }, 500);
  };

  return (
    <footer className="bg-white border-t border-border mt-20">
      <div className="container py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img
                src="/manus-storage/aura-logo_339529bd.png"
                alt="Aura Wear"
                className="w-6 h-6"
              />
              <span className="font-display text-lg font-semibold">
                AURA WEAR
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">{t("footer.shop")}</h4>
            <nav className="space-y-2">
              <Link href="/collections">
                <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t("footer.collections")}
                </a>
              </Link>
              <Link href="/collections?category=Shirts">
                <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t("category.shirts")}
                </a>
              </Link>
              <Link href="/collections?category=Trousers">
                <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t("category.trousers")}
                </a>
              </Link>
              <Link href="/collections?category=Coats">
                <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t("category.coats")}
                </a>
              </Link>
            </nav>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">
              {t("footer.company")}
            </h4>
            <nav className="space-y-2">
              <Link href="/about">
                <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t("nav.about")}
                </a>
              </Link>
              <Link href="/contact">
                <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t("nav.contact")}
                </a>
              </Link>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Terms of Service
              </a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">
              {t("footer.newsletter")}
            </h4>
            <p className="text-sm text-muted-foreground">
              {t("footer.newsletterText")}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 text-sm"
                  required
                />
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>{t("footer.copyright")}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
