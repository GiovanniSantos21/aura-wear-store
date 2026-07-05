import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { products, categories } from "@/data/products";

function getCategoryTranslation(category: string, t: (key: string) => string): string {
  const categoryMap: Record<string, string> = {
    All: "category.all",
    Shirts: "category.shirts",
    Trousers: "category.trousers",
    Coats: "category.coats",
    Sweaters: "category.sweaters",
  };
  const key = categoryMap[category];
  return t(key);
}

export default function Collections() {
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
        {/* Page Header */}
        <section className="bg-white border-b border-border py-12">
          <div className="container space-y-4">
            <h1 className="font-display text-5xl font-bold text-foreground">
              {t("collections.title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {t("collections.subtitle")}
            </p>
          </div>
        </section>

        {/* Filters and Products */}
        <section className="py-12">
          <div className="container space-y-8">
            {/* Category Filter */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-foreground">
                {t("collections.filter")}
              </h3>
              <div className="flex gap-3 flex-wrap">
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
                    {getCategoryTranslation(category, t)}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              {t("collections.showing")} {filteredProducts.length} {t("collections.items")}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  {t("collections.empty")}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
