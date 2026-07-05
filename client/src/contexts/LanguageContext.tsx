import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "pt";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.collections": "Collections",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.title": "Wear What Feels Right",
    "hero.subtitle":
      "Thoughtfully designed clothing for modern living. Quality, simplicity, and timeless elegance in every piece.",
    "hero.cta": "Explore Collection",
    "about.title": "About Aura Wear",
    "about.subtitle":
      "Thoughtfully designed clothing for modern living",
    "about.story": "Our Story",
    "about.story.text1":
      "Aura Wear was founded with a simple belief: great clothing should be accessible, sustainable, and beautifully designed. We started as a small team of designers and makers who were frustrated with the fast fashion industry and wanted to create something better.",
    "about.story.text2":
      "Every piece in our collection is carefully curated to embody quality craftsmanship and timeless style. We believe in the power of intentional dressing—choosing pieces that make you feel confident and comfortable, pieces that last beyond a season.",
    "about.values": "Our Values",
    "about.quality": "Quality",
    "about.quality.desc":
      "We prioritize quality over quantity. Each piece is made with premium materials and exceptional craftsmanship.",
    "about.sustainability": "Sustainability",
    "about.sustainability.desc":
      "We work with ethical manufacturers and use sustainable materials whenever possible.",
    "about.simplicity": "Simplicity",
    "about.simplicity.desc":
      "Timeless designs that transcend trends. Pieces that work together to create a cohesive wardrobe.",
    "about.accessibility": "Accessibility",
    "about.accessibility.desc":
      "Premium quality should be accessible. We believe in fair pricing and transparent practices.",
    "about.process": "Our Process",
    "about.process.text":
      "From concept to production, we maintain strict standards. Our design team spends months researching trends, materials, and customer feedback. We work closely with our manufacturers to ensure every detail meets our expectations. Before any piece reaches you, it passes through rigorous quality checks.",
    "about.cta": "Explore Collection",
    "collections.title": "Collections",
    "collections.subtitle":
      "Explore our complete range of thoughtfully designed clothing, carefully selected for quality and timeless style.",
    "collections.filter": "Filter by Category",
    "collections.showing": "Showing",
    "collections.items": "items",
    "collections.empty": "No products found in this category.",
    "product.color": "Color",
    "product.size": "Size",
    "product.addToCart": "Add to Cart",
    "product.adding": "Adding...",
    "product.quantity": "Quantity",
    "product.shipping": "Shipping",
    "product.shippingText": "Free shipping on orders over $100",
    "product.returns": "Returns",
    "product.returnsText": "30-day return policy on all items",
    "product.backToCollections": "Back to Collections",
    "cart.title": "Your Cart",
    "cart.empty": "Your cart is empty",
    "cart.emptyText": "Start shopping to add items to your collection",
    "cart.continueShopping": "Continue Shopping",
    "cart.orderSummary": "Order Summary",
    "cart.subtotal": "Subtotal",
    "cart.items": "items",
    "cart.shipping": "Shipping",
    "cart.free": "Free",
    "cart.tax": "Tax",
    "cart.total": "Total",
    "cart.checkout": "Complete Order",
    "cart.processing": "Processing...",
    "cart.demoNotice": "This is a demo store. No actual payment will be processed.",
    "contact.title": "Get in Touch",
    "contact.subtitle":
      "We would love to hear from you. Send us a message and we will respond as soon as possible.",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.address": "Address",
    "contact.hours": "Hours",
    "contact.name": "Name",
    "contact.namePlaceholder": "Your name",
    "contact.emailPlaceholder": "your@email.com",
    "contact.subject": "Subject",
    "contact.subjectPlaceholder": "How can we help?",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Your message...",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "footer.description":
      "Thoughtfully designed clothing for modern living. Quality, simplicity, and timeless elegance.",
    "footer.shop": "Shop",
    "footer.company": "Company",
    "footer.newsletter": "Newsletter",
    "footer.newsletterText":
      "Subscribe for exclusive offers and new arrivals.",
    "footer.copyright": "© 2024 Aura Wear. All rights reserved.",
    "footer.newsletterSuccess": "Welcome to our newsletter!",
    "footer.newsletterCheck": "Check your email for exclusive offers.",
    "contact.messageSent": "Message sent!",
    "contact.messageResponse": "Thank you for contacting us. We will get back to you soon.",
    "cart.addedSuccess": "Added to your collection",
    "cart.orderPlaced": "Order placed successfully!",
    "product.notFound": "Product not found",
  },
  pt: {
    "nav.home": "Início",
    "nav.collections": "Coleções",
    "nav.about": "Sobre",
    "nav.contact": "Contato",
    "hero.title": "Use o que se Sente Certo",
    "hero.subtitle":
      "Roupas cuidadosamente projetadas para a vida moderna. Qualidade, simplicidade e elegância atemporal em cada peça.",
    "hero.cta": "Explorar Coleção",
    "about.title": "Sobre Aura Wear",
    "about.subtitle":
      "Roupas cuidadosamente projetadas para a vida moderna",
    "about.story": "Nossa História",
    "about.story.text1":
      "Aura Wear foi fundada com uma crença simples: roupas de qualidade devem ser acessíveis, sustentáveis e lindamente projetadas. Começamos como um pequeno time de designers e criadores frustrados com a indústria da moda rápida e querendo criar algo melhor.",
    "about.story.text2":
      "Cada peça em nossa coleção é cuidadosamente selecionada para incorporar artesanato de qualidade e estilo atemporal. Acreditamos no poder do vestiário intencional—escolher peças que o fazem se sentir confiante e confortável, peças que duram além de uma estação.",
    "about.values": "Nossos Valores",
    "about.quality": "Qualidade",
    "about.quality.desc":
      "Priorizamos qualidade sobre quantidade. Cada peça é feita com materiais premium e artesanato excepcional.",
    "about.sustainability": "Sustentabilidade",
    "about.sustainability.desc":
      "Trabalhamos com fabricantes éticos e usamos materiais sustentáveis sempre que possível.",
    "about.simplicity": "Simplicidade",
    "about.simplicity.desc":
      "Designs atemporais que transcendem tendências. Peças que funcionam juntas para criar um guarda-roupa coeso.",
    "about.accessibility": "Acessibilidade",
    "about.accessibility.desc":
      "Qualidade premium deve ser acessível. Acreditamos em preços justos e práticas transparentes.",
    "about.process": "Nosso Processo",
    "about.process.text":
      "Do conceito à produção, mantemos padrões rigorosos. Nosso time de design passa meses pesquisando tendências, materiais e feedback dos clientes. Trabalhamos de perto com nossos fabricantes para garantir que cada detalhe atenda às nossas expectativas. Antes de qualquer peça chegar até você, ela passa por verificações rigorosas de qualidade.",
    "about.cta": "Explorar Coleção",
    "collections.title": "Coleções",
    "collections.subtitle":
      "Explore nossa gama completa de roupas cuidadosamente projetadas, cuidadosamente selecionadas para qualidade e estilo atemporal.",
    "collections.filter": "Filtrar por Categoria",
    "collections.showing": "Mostrando",
    "collections.items": "itens",
    "collections.empty": "Nenhum produto encontrado nesta categoria.",
    "product.color": "Cor",
    "product.size": "Tamanho",
    "product.addToCart": "Adicionar ao Carrinho",
    "product.adding": "Adicionando...",
    "product.quantity": "Quantidade",
    "product.shipping": "Envio",
    "product.shippingText": "Envio grátis em pedidos acima de $100",
    "product.returns": "Devoluções",
    "product.returnsText": "Política de devolução de 30 dias em todos os itens",
    "product.backToCollections": "Voltar para Coleções",
    "cart.title": "Seu Carrinho",
    "cart.empty": "Seu carrinho está vazio",
    "cart.emptyText": "Comece a comprar para adicionar itens à sua coleção",
    "cart.continueShopping": "Continuar Comprando",
    "cart.orderSummary": "Resumo do Pedido",
    "cart.subtotal": "Subtotal",
    "cart.items": "itens",
    "cart.shipping": "Envio",
    "cart.free": "Grátis",
    "cart.tax": "Imposto",
    "cart.total": "Total",
    "cart.checkout": "Finalizar Pedido",
    "cart.processing": "Processando...",
    "cart.demoNotice":
      "Esta é uma loja de demonstração. Nenhum pagamento real será processado.",
    "contact.title": "Entre em Contato",
    "contact.subtitle":
      "Adoraríamos ouvir você. Envie-nos uma mensagem e responderemos assim que possível.",
    "contact.email": "E-mail",
    "contact.phone": "Telefone",
    "contact.address": "Endereço",
    "contact.hours": "Horários",
    "contact.name": "Nome",
    "contact.namePlaceholder": "Seu nome",
    "contact.emailPlaceholder": "seu@email.com",
    "contact.subject": "Assunto",
    "contact.subjectPlaceholder": "Como podemos ajudar?",
    "contact.message": "Mensagem",
    "contact.messagePlaceholder": "Sua mensagem...",
    "contact.send": "Enviar Mensagem",
    "contact.sending": "Enviando...",
    "footer.description":
      "Roupas cuidadosamente projetadas para a vida moderna. Qualidade, simplicidade e elegância atemporal.",
    "footer.shop": "Loja",
    "footer.company": "Empresa",
    "footer.newsletter": "Boletim",
    "footer.newsletterText":
      "Inscreva-se para ofertas exclusivas e novos lançamentos.",
    "footer.copyright": "© 2024 Aura Wear. Todos os direitos reservados.",
    "footer.newsletterSuccess": "Bem-vindo ao nosso boletim!",
    "footer.newsletterCheck": "Verifique seu e-mail para ofertas exclusivas.",
    "contact.messageSent": "Mensagem enviada!",
    "contact.messageResponse": "Obrigado por entrar em contato. Retornaremos em breve.",
    "cart.addedSuccess": "Adicionado à sua coleção",
    "cart.orderPlaced": "Pedido realizado com sucesso!",
    "product.notFound": "Produto não encontrado",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem("aura-language") as Language;
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "pt")) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("aura-language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
