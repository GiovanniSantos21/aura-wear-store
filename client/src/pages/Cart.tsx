import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { products } from "@/data/products";
import { Link } from "wouter";
import { Trash2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { t } = useLanguage();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const getProductDetails = (productId: string) => {
    return products.find((p) => p.id === productId);
  };

  const calculateTotal = () => {
    return cart.items.reduce((total, item) => {
      const product = getProductDetails(item.productId);
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      toast.success(t("cart.orderPlaced"), {
        description: t("cart.demoNotice"),
      });
      clearCart();
      setIsCheckingOut(false);
    }, 1000);
  };

  const total = calculateTotal();
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-white border-b border-border py-12">
          <div className="container">
            <h1 className="font-display text-5xl font-bold text-foreground">
              {t("cart.title")}
            </h1>
          </div>
        </section>

        {/* Cart Content */}
        <section className="py-12">
          <div className="container">
            {cart.items.length === 0 ? (
              <div className="text-center py-20 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-display font-bold text-foreground">
                    {t("cart.empty")}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {t("cart.emptyText")}
                  </p>
                </div>
                <Link href="/collections">
                  <a>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                      {t("cart.continueShopping")}
                    </Button>
                  </a>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                  {cart.items.map((item, index) => {
                    const product = getProductDetails(item.productId);
                    if (!product) return null;

                    return (
                      <div
                        key={`${item.productId}-${item.selectedColor}-${item.selectedSize}-${index}`}
                        className="flex gap-4 p-4 bg-white border border-border rounded-lg hover:shadow-sm transition-shadow"
                      >
                        {/* Product Image */}
                        <div className="w-24 h-24 bg-secondary rounded overflow-hidden flex-shrink-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 space-y-2">
                          <h3 className="font-semibold text-foreground">
                            {t(`product.${product.id}.name`) || product.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {t("product.color")}: {t(`color.${item.selectedColor.toLowerCase().replace(/ /g, '')}`) || item.selectedColor} | {t("product.size")}
                            : {item.selectedSize}
                          </p>
                          <p className="text-lg font-semibold text-primary">
                            ${(product.price * item.quantity).toFixed(2)}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 w-fit">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  Math.max(1, item.quantity - 1),
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="px-2 py-1 border border-border rounded hover:bg-secondary transition-colors text-sm"
                            >
                              −
                            </button>
                            <span className="w-6 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity + 1,
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="px-2 py-1 border border-border rounded hover:bg-secondary transition-colors text-sm"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() =>
                            removeFromCart(
                              item.productId,
                              item.selectedColor,
                              item.selectedSize
                            )
                          }
                          className="text-destructive hover:bg-destructive/10 p-2 rounded transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                  <div className="bg-white border border-border rounded-lg p-6 space-y-4 sticky top-24">
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      {t("cart.orderSummary")}
                    </h3>

                    <div className="space-y-3 border-t border-border pt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {itemCount} {t("cart.items")}
                        </span>
                        <span className="font-medium text-foreground">
                          ${total.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {t("cart.shipping")}
                        </span>
                        <span className="font-medium text-foreground">
                          {total > 100 ? t("cart.free") : "$10.00"}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {t("cart.tax")}
                        </span>
                        <span className="font-medium text-foreground">
                          ${(total * 0.1).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 flex justify-between">
                      <span className="font-semibold text-foreground">
                        {t("cart.total")}
                      </span>
                      <span className="text-xl font-bold text-primary">
                        ${(total * 1.1 + (total > 100 ? 0 : 10)).toFixed(2)}
                      </span>
                    </div>

                    <Button
                      onClick={handleCheckout}
                      disabled={isCheckingOut}
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    >
                      {isCheckingOut
                        ? t("cart.processing")
                        : t("cart.checkout")}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>

                    <p className="text-xs text-muted-foreground text-center pt-2">
                      {t("cart.demoNotice")}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
