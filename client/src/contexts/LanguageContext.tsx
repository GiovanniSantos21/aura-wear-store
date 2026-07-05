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
    "category.shirts": "Shirts",
    "category.trousers": "Trousers",
    "category.coats": "Coats",
    "category.sweaters": "Sweaters",
    "footer.collections": "Collections",
    "product.color.label": "Color",
    "product.size.label": "Size",
    "product.addToCart.button": "Add to Cart",
    "product.adding.button": "Adding...",
    "category.all": "All",
    "product.1.name": "Linen Button-Up Shirt",
    "product.1.description": "Premium linen shirt with a relaxed fit. Perfect for warm weather and effortless style. Features natural texture and breathable fabric.",
    "product.2.name": "Oversized Wool Coat",
    "product.2.description": "Luxurious oversized wool coat in deep charcoal. Crafted from premium wool blend for warmth and sophistication. Timeless piece for any wardrobe.",
    "product.3.name": "Tailored Trousers",
    "product.3.description": "Impeccably tailored trousers in warm taupe. High-waisted with a clean silhouette. Versatile piece that works for any occasion.",
    "product.4.name": "Minimal Tee",
    "product.4.description": "Essential cotton t-shirt with a perfect fit. Available in neutral colors. The foundation of any capsule wardrobe.",
    "product.5.name": "Linen Trousers",
    "product.5.description": "Lightweight linen trousers perfect for summer. Relaxed fit with a natural drape. Breathable and comfortable for all-day wear.",
    "product.6.name": "Cashmere Sweater",
    "product.6.description": "Luxurious cashmere blend sweater. Soft, warm, and incredibly comfortable. A wardrobe staple for year-round elegance.",
    "product.7.name": "Wide-Leg Jeans",
    "product.7.description": "Modern wide-leg jeans in natural indigo. High-waisted with a comfortable fit. Timeless denim that works with everything.",
    "product.8.name": "Silk Camisole",
    "product.8.description": "Elegant silk camisole with a delicate drape. Perfect as a layering piece or worn on its own. Luxurious and versatile.",
    "color.cream": "Cream",
    "color.taupe": "Taupe",
    "color.sage": "Sage",
    "color.charcoal": "Charcoal",
    "color.camel": "Camel",
    "color.black": "Black",
    "color.white": "White",
    "color.indigo": "Indigo",
    "color.lightWash": "Light Wash",
    "color.terracotta": "Terracotta",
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
    "category.shirts": "Camisetas",
    "category.trousers": "Calças",
    "category.coats": "Casacos",
    "category.sweaters": "Suéteres",
    "footer.collections": "Coleções",
    "product.color.label": "Cor",
    "product.size.label": "Tamanho",
    "product.addToCart.button": "Adicionar ao Carrinho",
    "product.adding.button": "Adicionando...",
    "category.all": "Todos",
    "product.1.name": "Camisa de Linho com Botões",
    "product.1.description": "Camisa de linho premium com corte relaxado. Perfeita para clima quente e estilo descontraído. Apresenta textura natural e tecido respirável.",
    "product.2.name": "Casaco de Lã Oversized",
    "product.2.description": "Luxuoso casaco de lã oversized em carvão profundo. Confeccionado em mistura de lã premium para calor e sofisticação. Peça atemporal para qualquer guarda-roupa.",
    "product.3.name": "Calças Alfaiatadas",
    "product.3.description": "Calças alfaiatadas impecavelmente feitas em taupes quente. Cintura alta com silhueta limpa. Peça versátil que funciona para qualquer ocasião.",
    "product.4.name": "Camiseta Minimalista",
    "product.4.description": "Camiseta essencial de algodão com ajuste perfeito. Disponível em cores neutras. A base de qualquer guarda-roupa cápsula.",
    "product.5.name": "Calças de Linho",
    "product.5.description": "Calças de linho leve perfeitas para o verão. Corte relaxado com drapeado natural. Respirável e confortável para usar o dia todo.",
    "product.6.name": "Suéter de Cashmere",
    "product.6.description": "Luxuoso suéter em mistura de cashmere. Macio, quente e incrivelmente confortável. Uma peça essencial do guarda-roupa para elegância o ano todo.",
    "product.7.name": "Jeans Perna Larga",
    "product.7.description": "Jeans moderno de perna larga em índigo natural. Cintura alta com ajuste confortável. Denim atemporal que combina com tudo.",
    "product.8.name": "Camiseta de Seda",
    "product.8.description": "Elegante camiseta de seda com drapeado delicado. Perfeita como peça de camadas ou usada sozinha. Luxuosa e versátil.",
    "color.cream": "Creme",
    "color.taupe": "Taupes",
    "color.sage": "Sálvia",
    "color.charcoal": "Carvão",
    "color.camel": "Camelo",
    "color.black": "Preto",
    "color.white": "Branco",
    "color.indigo": "Índigo",
    "color.lightWash": "Lavagem Clara",
    "color.terracotta": "Terracota",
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
