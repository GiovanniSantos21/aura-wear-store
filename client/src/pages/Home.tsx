import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { products, categories } from "@/data/products";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <img
            src="/manus-storage/aura-hero-banner_b3d94d81.png"
            alt="Aura Wear Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

          {/* Hero Content */}
          <div className="relative z-10 container max-w-2xl text-white space-y-6 animate-fade-in-scale">
            <h1 className="font-display text-6xl md:text-7xl font-bold leading-tight">
              {t("hero.title")}
            </h1>
            <p className="text-lg md:text-xl font-light max-w-lg">
              {t("hero.subtitle")}
            </p>
            <Link href="/collections">
              <a>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base"
                >
                  {t("hero.cta")}
                </Button>
              </a>
            </Link>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 bg-white">
          <div className="container max-w-3xl text-center space-y-6">
            <h2 className="font-display text-4xl font-bold text-foreground">
              About Aura Wear
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded with a simple belief: great clothing should be accessible,
              sustainable, and beautifully designed. Every piece in our
              collection is carefully curated to embody quality craftsmanship
              and timeless style. We believe in the power of intentional
              dressing—choosing pieces that make you feel confident and
              comfortable.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From premium linens to luxurious wools, each fabric is selected
              for its durability and feel. We work with ethical manufacturers
              who share our commitment to quality and sustainability.
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container space-y-12">
            {/* Section Header */}
            <div className="text-center space-y-4">
              <h2 className="font-display text-4xl font-bold text-foreground">
                {t("collections.title")}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t("collections.subtitle")}
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex justify-center gap-3 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium text-sm transition-all ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-white text-foreground border border-border hover:border-primary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="container max-w-2xl text-center space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-4xl font-bold text-foreground">
                Start Your Collection
              </h2>
              <p className="text-lg text-muted-foreground">
                Build a wardrobe that reflects who you are. Shop our latest
                arrivals and timeless essentials.
              </p>
            </div>
            <Link href="/collections">
              <a>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base"
                >
                  Shop Now
                </Button>
              </a>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
