import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-border py-16">
          <div className="container max-w-3xl space-y-4">
            <h1 className="font-display text-5xl font-bold text-foreground">
              {t("about.title")}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t("about.subtitle")}
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container max-w-3xl space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-foreground">
                {t("about.story")}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("about.story.text1")}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("about.story.text2")}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-foreground">
                {t("about.values")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    {t("about.quality")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("about.quality.desc")}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    {t("about.sustainability")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("about.sustainability.desc")}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    {t("about.simplicity")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("about.simplicity.desc")}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    {t("about.accessibility")}
                  </h3>
                  <p className="text-muted-foreground">
                    {t("about.accessibility.desc")}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-t border-border pt-8">
              <h2 className="font-display text-3xl font-bold text-foreground">
                {t("about.process")}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("about.process.text")}
              </p>
            </div>

            <div className="pt-8">
              <Link href="/collections">
                <a>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    {t("about.cta")}
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
