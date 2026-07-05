import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { products } from "@/data/products";
import { Link } from "wouter";
import { Trash2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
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
      toast.success("Order placed successfully!", {
        description: "Thank you for your purchase. This is a demo store.",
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
              Your Cart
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
                    Your cart is empty
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Start shopping to add items to your collection
                  </p>
                </div>
                <Link href="/collections">
                  <a>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                      Continue Shopping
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
                        className="bg-white rounded-lg border border-border p-6 flex gap-6"
                      >
                        {/* Product Image */}
                        <div className="w-24 h-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 space-y-2">
                          <h3 className="font-display font-semibold text-foreground">
                            {product.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Color: {item.selectedColor} • Size: {item.selectedSize}
                          </p>
                          <p className="text-lg font-semibold text-primary">
                            ${(product.price * item.quantity).toFixed(2)}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 pt-2">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity - 1,
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="px-2 py-1 border border-border rounded hover:bg-secondary transition-colors"
                            >
                              −
                            </button>
                            <span className="w-8 text-center font-medium">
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
                              className="px-2 py-1 border border-border rounded hover:bg-secondary transition-colors"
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
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-lg border border-border p-6 space-y-6 sticky top-24">
                    <h2 className="font-display font-bold text-foreground text-lg">
                      Order Summary
                    </h2>

                    {/* Summary Details */}
                    <div className="space-y-3 border-b border-border pb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Subtotal ({itemCount} items)
                        </span>
                        <span className="font-medium text-foreground">
                          ${total.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="font-medium text-primary">Free</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tax</span>
                        <span className="font-medium text-foreground">
                          ${(total * 0.1).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center">
                      <span className="font-display font-bold text-foreground">
                        Total
                      </span>
                      <span className="text-2xl font-bold text-primary">
                        ${(total * 1.1).toFixed(2)}
                      </span>
                    </div>

                    {/* Checkout Button */}
                    <Button
                      onClick={handleCheckout}
                      disabled={isCheckingOut}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base"
                    >
                      {isCheckingOut ? "Processing..." : "Complete Order"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>

                    {/* Demo Notice */}
                    <p className="text-xs text-muted-foreground text-center bg-secondary/50 p-3 rounded">
                      This is a demo store. No actual payment will be processed.
                    </p>

                    {/* Continue Shopping */}
                    <Link href="/collections">
                      <a className="block text-center text-sm text-primary hover:underline">
                        Continue Shopping
                      </a>
                    </Link>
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
