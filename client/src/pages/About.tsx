import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-border py-16">
          <div className="container max-w-3xl space-y-4">
            <h1 className="font-display text-5xl font-bold text-foreground">
              About Aura Wear
            </h1>
            <p className="text-xl text-muted-foreground">
              Thoughtfully designed clothing for modern living
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container max-w-3xl space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-foreground">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Aura Wear was founded with a simple belief: great clothing should
                be accessible, sustainable, and beautifully designed. We started
                as a small team of designers and makers who were frustrated with
                the fast fashion industry and wanted to create something better.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every piece in our collection is carefully curated to embody
                quality craftsmanship and timeless style. We believe in the power
                of intentional dressing—choosing pieces that make you feel
                confident and comfortable, pieces that last beyond a season.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-foreground">
                Our Values
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    Quality
                  </h3>
                  <p className="text-muted-foreground">
                    We prioritize quality over quantity. Each piece is made with
                    premium materials and exceptional craftsmanship.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    Sustainability
                  </h3>
                  <p className="text-muted-foreground">
                    We work with ethical manufacturers and use sustainable
                    materials whenever possible.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    Simplicity
                  </h3>
                  <p className="text-muted-foreground">
                    Timeless designs that transcend trends. Pieces that work
                    together to create a cohesive wardrobe.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    Accessibility
                  </h3>
                  <p className="text-muted-foreground">
                    Premium quality should be accessible. We believe in fair
                    pricing and transparent practices.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-foreground">
                Our Process
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From concept to production, we maintain strict standards. Our
                design team spends months researching trends, materials, and
                customer feedback. We work closely with our manufacturers to
                ensure every detail meets our expectations. Before any piece
                reaches you, it passes through rigorous quality checks.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white border-t border-border">
          <div className="container max-w-2xl text-center space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-4xl font-bold text-foreground">
                Join Our Community
              </h2>
              <p className="text-lg text-muted-foreground">
                Discover how Aura Wear can transform your wardrobe with
                thoughtfully designed pieces.
              </p>
            </div>
            <Link href="/collections">
              <a>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base"
                >
                  Explore Collection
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
