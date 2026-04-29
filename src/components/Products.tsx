import { ProductCard, Button } from "./ui/product-card";

export default function Products() {
  const products = [
    {
      title: "Garments",
      description: "High-quality fabrics and modern designs for everyday comfort and durability.",
      features: [
        "Premium breathable fabrics",
        "Custom embroidery & printing",
        "Bulk ordering available",
        "Multiple size ranges",
      ],
      buttonText: "Inquire Now",
      imageSrc: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=320",
      imageAlt: "Garments",
    },
    {
      title: "Safety Workwear",
      description: "Industry-standard protective gear ensuring safety without compromising mobility.",
      features: [
        "High-visibility materials",
        "Fire-retardant options",
        "Durable stitching",
        "Compliance with safety standards",
      ],
      buttonText: "Get Quote",
      imageSrc: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=320",
      imageAlt: "Safety Workwear",
    },
    {
      title: "Corporate Wear",
      description: "Professional and elegant uniforms that represent your brand with pride.",
      features: [
        "Tailored fit designs",
        "Wrinkle-resistant fabrics",
        "Brand color matching",
        "Elegant finish",
      ],
      buttonText: "Discuss Needs",
      imageSrc: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=320",
      imageAlt: "Corporate Wear",
    },
    {
      title: "Corporate Gifting",
      description: "Thoughtful and premium gifts to appreciate your clients and employees.",
      features: [
        "Curated premium sets",
        "Custom branding & packaging",
        "Wide range of categories",
        "Festive & milestone gifting",
      ],
      buttonText: "View Catalog",
      imageSrc: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=320",
      imageAlt: "Corporate Gifting",
      isPremium: true,
    },
  ];

  return (
    <section id="products" className="py-24 bg-[#020617] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-bold uppercase tracking-wider text-amber-500 mb-2">
            Our Offerings
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Comprehensive Supply Solutions
          </h2>
          <p className="text-lg text-slate-400">
            Discover our range of products designed to meet the diverse needs of modern businesses, crafted with precision and quality in mind.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>

        {/* Unique Request Card */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold mb-2">Need Something Custom?</h3>
            <p className="text-slate-400">
              Are you looking for a specific product not listed here? Don't hesitate to contact us. We source and manufacture a wide variety of custom goods tailored to your exact specifications.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-auto">
            <Button variant="default" size="lg" className="w-full md:w-auto" asChild>
              <a href="#buyer">Contact Sourcing Team</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
