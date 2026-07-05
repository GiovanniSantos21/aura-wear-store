import { useState } from "react";
import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);

    // Simulate a brief delay for feedback
    setTimeout(() => {
      addToCart(product.id, 1, selectedColor, selectedSize);
      toast.success(`Added to your collection`, {
        description: `${product.name} in ${selectedColor}`,
      });
      setIsAdding(false);
    }, 200);
  };

  return (
    <Link href={`/product/${product.id}`}>
      <a
        className="group block animate-fade-in-scale"
        style={{
          animationDelay: `${index * 30}ms`,
        }}
      >
        <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
          {/* Product Image */}
          <div className="relative overflow-hidden bg-secondary aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Product Info */}
          <div className="p-4 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                {product.category}
              </p>
              <h3 className="text-base font-display font-semibold text-foreground mt-1 line-clamp-2">
                {t(`product.${product.id}.name`) || product.name}
              </h3>
            </div>

            {/* Price */}
            <p className="text-lg font-semibold text-foreground">
              ${product.price.toFixed(2)}
            </p>

            {/* Color Selector */}
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                {t("product.color.label")}
              </p>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedColor(color);
                    }}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${
                      selectedColor === color
                        ? "border-primary scale-110"
                        : "border-border hover:border-primary/50"
                    }`}
                    title={t(`color.${color.toLowerCase().replace(/ /g, '')}`) || color}
                    style={{
                      backgroundColor: getColorValue(color),
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                {t("product.size.label")}
              </p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.slice(0, 3).map((size) => (
                  <button
                    key={size}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedSize(size);
                    }}
                    className={`px-3 py-1 text-xs font-medium rounded border transition-all ${
                      selectedSize === size
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-white text-foreground border-border hover:border-primary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              {isAdding ? t("product.adding.button") : t("product.addToCart.button")}
            </Button>
          </div>
        </div>
      </a>
    </Link>
  );
}

function getColorValue(color: string): string {
  const colorMap: Record<string, string> = {
    Cream: "#F8F6F3",
    Taupe: "#E8E4E0",
    Charcoal: "#1A1816",
    White: "#FFFFFF",
    Black: "#000000",
    Sage: "#9CAF88",
    Camel: "#C9A876",
    Terracotta: "#C85A3A",
    Indigo: "#4B5563",
    "Light Wash": "#B8C5D6",
  };
  return colorMap[color] || "#E8E4E0";
}
