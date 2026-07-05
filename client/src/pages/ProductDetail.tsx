import { useState } from "react";
import { useRoute } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { products } from "@/data/products";
import { toast } from "sonner";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { Link } from "wouter";

function getColorValue(color: string): string {
  const colorMap: Record<string, string> = {
    Red: "#C85A3A",
    Beige: "#D4C5B9",
    White: "#F5F5F5",
    Black: "#1F1F1F",
    Navy: "#1B3A5C",
    Taupe: "#8B8680",
    Cream: "#FFFDD0",
    Green: "#7A9B6F",
  };
  return colorMap[color] || "#E5E5E5";
}

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const product = products.find((p) => p.id === params?.id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container py-12">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-display font-bold">
              {t("product.notFound")}
            </h1>
            <Link href="/collections">
              <a className="text-primary hover:underline">
                {t("product.backToCollections")}
              </a>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Initialize selected values
  if (!selectedColor) setSelectedColor(product.colors[0]);
  if (!selectedSize) setSelectedSize(product.sizes[0]);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product.id, quantity, selectedColor, selectedSize);
      toast.success(t("cart.addedSuccess"), {
        description: `${quantity}x ${product.name} in ${selectedColor}`,
      });
      setIsAdding(false);
      setQuantity(1);
    }, 200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-border">
          <div className="container py-4">
            <Link href="/collections">
              <a className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <ChevronLeft className="w-4 h-4" />
                {t("product.backToCollections")}
              </a>
            </Link>
          </div>
        </div>

        {/* Product Detail */}
        <section className="py-12">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Product Image */}
              <div className="flex items-center justify-center bg-secondary rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="space-y-8">
                {/* Header */}
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                    {product.category}
                  </p>
                  <h1 className="font-display text-4xl font-bold text-foreground">
                    {t(`product.${product.id}.name`) || product.name}
                  </h1>
                  <p className="text-2xl font-semibold text-primary">
                    ${product.price.toFixed(2)}
                  </p>
                </div>

                {/* Description */}
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t(`product.${product.id}.description`) || product.description}
                </p>

                {/* Color Selector */}
                <div className="space-y-4">
                  <div>
                    <p className="text-sm uppercase tracking-widest font-semibold text-foreground mb-3">
                      {t("product.color")}: {t(`color.${selectedColor.toLowerCase().replace(/ /g, '')}`) || selectedColor}
                    </p>
                    <div className="flex gap-3">
                      {product.colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-10 h-10 rounded-full border-2 transition-all ${
                            selectedColor === color
                              ? "border-primary scale-110"
                              : "border-border hover:border-primary/50"
                          }`}
                          title={color}
                          style={{
                            backgroundColor: getColorValue(color),
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Size Selector */}
                <div className="space-y-4">
                  <div>
                    <p className="text-sm uppercase tracking-widest font-semibold text-foreground mb-3">
                      {t("product.size")}: {selectedSize}
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 text-sm font-medium rounded border transition-all ${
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
                </div>

                {/* Quantity Selector */}
                <div className="space-y-4">
                  <div>
                    <p className="text-sm uppercase tracking-widest font-semibold text-foreground mb-3">
                      {t("product.quantity")}
                    </p>
                    <div className="flex items-center gap-3 w-fit">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-2 border border-border rounded hover:bg-secondary transition-colors"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-2 border border-border rounded hover:bg-secondary transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <Button
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base h-12"
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  {isAdding ? t("product.adding") : t("product.addToCart")}
                </Button>

                {/* Info Sections */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-1">
                      {t("product.shipping")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("product.shippingText")}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-1">
                      {t("product.returns")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("product.returnsText")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
