import { NextResponse } from 'next/server';

const fashionCollection = [
  {
    id: 1,
    title: "Alpine Ridge Puffer",
    category: "winter",
    brandName: "North Summit",
    designerName: "Elena Rostova",
    article: "Engineered for sub-zero temperatures, the Alpine Ridge Puffer combines ethical down with a weather-resistant exterior. Its sleek, modern silhouette ensures you stay both remarkably warm and effortlessly stylish during the harshest winters without added bulk.",
    image: "https://www.bangladeshmonitor.com.bd/lifestyle_img/Corporates----61.jpg"
  },
  {
    id: 2,
    title: "Cashmere Turtleneck Sweater",
    category: "winter",
    brandName: "Luxe Knits",
    designerName: "Marcus Thorne",
    article: "Woven from the finest sustainably sourced Mongolian cashmere, this turtleneck offers unparalleled softness and insulation. It drapes beautifully over the body, providing a sophisticated layering piece that transitions seamlessly from office hours to evening gatherings.",
    image: "https://www.montecarlo.in/cdn/shop/products/223062592-2-36_6.jpg?v=1705928138"
  },
  {
    id: 3,
    title: "Heavyweight Wool Overcoat",
    category: "winter",
    brandName: "Heritage Tailors",
    designerName: "Arthur Pendelton",
    article: "A timeless classic modernized with structural shoulders and a tailored waist. Handcrafted from heavy twill wool, this overcoat delivers robust protection against the cold while maintaining an undeniably sharp and refined appearance for any formal occasion.",
    image: "https://www.javinishka.com/cdn/shop/files/WLC04_1.webp?v=1746467167&width=1445"
  },
  {
    id: 4,
    title: "Breeze Linen Button-Down",
    category: "summer",
    brandName: "Coastal Wear",
    designerName: "Sophia Lin",
    article: "Lightweight and incredibly breathable, this pure linen shirt is your ultimate companion for hot, humid days. The relaxed fit promotes airflow, while the crisp collar ensures you look composed whether you are walking the beach or attending a casual lunch.",
    image: "https://www.apparelgroup.com/en/wp-content/uploads/2023/07/the-best-summer-dresses-for-a-stylish-wardrobe-img-1.webp"
  },
  {
    id: 5,
    title: "Sunset Maxi Dress",
    category: "summer",
    brandName: "Aura Boutique",
    designerName: "Isabella Cruz",
    article: "Featuring vibrant, hand-painted floral motifs, this flowing maxi dress captures the vibrant energy of summer evenings. Its airy chiffon fabric gracefully catches the coastal breeze, making it an exquisite choice for resort dinners and twilight events.",
    image: "https://byfon.es/cdn/shop/files/sunset-maxi-dress-brown-111540.jpg?v=1750586446&width=900"
  },
  {
    id: 6,
    title: "Classic Canvas Espadrilles",
    category: "summer",
    brandName: "Sol Footwear",
    designerName: "Julian Vance",
    article: "Rooted in Mediterranean tradition, these comfortable espadrilles feature a durable jute sole and breathable organic canvas. They are effortlessly versatile, slipping on for spontaneous weekend excursions or relaxed sunny afternoons in the city.",
    image: "https://spierandmackay.com/files/catalog/PRODUCT_IMAGES/11507_5207-flatlay-shoes-1633x2643.jpg"
  },
  {
    id: 7,
    title: "Oversized Straw Sun Hat",
    category: "summer",
    brandName: "Riviera",
    designerName: "Chloe Dupont",
    article: "Meticulously woven from natural raffia, this wide-brim hat provides superior UV protection with a touch of old-world glamour. It instantly elevates any poolside attire while keeping you cool and completely shaded from the midday sun.",
    image: "https://i.pinimg.com/564x/39/cf/a6/39cfa64ee69d2990b241a0c43ee42425.jpg"
  },
  {
    id: 8,
    title: "Tailored Navy Suit",
    category: "male",
    brandName: "Savile & Co.",
    designerName: "Henry Cavendish",
    article: "Precision-cut from worsted wool, this two-piece suit epitomizes modern masculine elegance. The slim but comfortable fit ensures a sharp silhouette, suitable for boardroom presentations, weddings, and high-profile evening receptions.",
    image: "https://images.stockcake.com/public/c/1/e/c1e7e9e0-04a0-44da-b11e-1a2a29533927_large/sophisticated-navy-suit-stockcake.jpg"
  },
  {
    id: 9,
    title: "Oxford Leather Brogues",
    category: "male",
    brandName: "Cobbler's Lane",
    designerName: "William Sterling",
    article: "Masterfully constructed with full-grain calf leather and intricate broguing details. These timeless shoes feature a Goodyear welted sole for exceptional durability, molding perfectly to your feet over time to become a cherished wardrobe staple.",
    image: "https://www.theroyalepeacock.com/cdn/shop/products/Robert-August-Custom-Mens-Shoes-11.jpg?v=1748098936&width=416"
  },
  {
    id: 10,
    title: "Minimalist Chronograph Watch",
    category: "male",
    brandName: "Zeitgeist",
    designerName: "Lars Jensen",
    article: "Exuding understated confidence, this watch combines a sleek matte black dial with a brushed titanium case. Its reliable Swiss movement and supple leather strap create a functional masterpiece for the contemporary gentleman who values precision.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 11,
    title: "Silk Slip Evening Gown",
    category: "female",
    brandName: "Veronique",
    designerName: "Camille Laurent",
    article: "Exquisitely cut on the bias to flatter the natural curves of the body, this pure silk gown radiates luxurious fluidity. Its minimalist cowl neck and delicate straps make it an impeccably chic choice for galas and sophisticated evening affairs.",
    image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 12,
    title: "Structured Leather Tote",
    category: "female",
    brandName: "Artisan Goods",
    designerName: "Mia Chen",
    article: "Spacious enough for daily essentials yet rigid enough to maintain its architectural shape. Crafted from scratch-resistant saffiano leather, this tote effortlessly bridges the gap between professional functionality and high-end fashion appeal.",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 13,
    title: "Pointed Toe Stiletto Heels",
    category: "female",
    brandName: "Empress",
    designerName: "Valentina Mora",
    article: "Command attention with these elegantly crafted stilettos, featuring a balanced arch and a glossy patent leather finish. They instantly elongate the legs and inject a dose of powerful femininity into both corporate tailoring and cocktail dresses.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 14,
    title: "Cashmere Wrap Scarf",
    category: "female",
    brandName: "Luxe Knits",
    designerName: "Elena Rostova",
    article: "Generously sized and feather-light, this pure cashmere wrap offers exquisite warmth and versatile styling options. It functions beautifully as a sophisticated shoulder drape for cool evenings or a cozy neck scarf during brisk morning commutes.",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 15,
    title: "Midnight Orchid Eau de Parfum",
    category: "perfume",
    brandName: "Maison d'Essence",
    designerName: "Antoine Roux",
    article: "A deeply intoxicating fragrance that opens with spicy notes of black pepper before settling into a rich, velvety heart of dark orchid and vanilla. This compelling scent leaves a lingering, mysterious trail that lasts well into the night.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 16,
    title: "Citrus Grove Cologne",
    category: "perfume",
    brandName: "Aqua Botanica",
    designerName: "Leo Bianchi",
    article: "Vibrant and energetically fresh, this cologne captures the essence of a sun-drenched Mediterranean orchard. Tart grapefruit and bright bergamot mingle with subtle woody undertones, providing an uplifting, crisp aroma perfect for daily wear.",
    image: "https://guyfox.com/cdn/shop/files/46.png?v=1762923825&width=1024"
  },
  {
    id: 17,
    title: "Rosewood & Amber Elixir",
    category: "perfume",
    brandName: "Alchemy Scents",
    designerName: "Clara Vane",
    article: "An opulent, warm fragrance blending the smoky sweetness of Brazilian rosewood with the golden warmth of precious amber. It is an intensely personal and comforting scent that wraps the wearer in an aura of refined elegance.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 18,
    title: "Geometric Gold Hoop Earrings",
    category: "accessories",
    brandName: "Auris Jewelry",
    designerName: "Sarah Mitz",
    article: "A contemporary reimagining of a classic staple, forged from ethical 18k solid gold. These angular hoops catch the light brilliantly from every direction, adding a striking yet polished accent to your everyday jewelry collection.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 19,
    title: "Classic Aviator Sunglasses",
    category: "accessories",
    brandName: "Optic Edge",
    designerName: "Jameson Ford",
    article: "Featuring polarized, anti-reflective lenses set within an ultra-durable, lightweight metal frame. These aviators offer uncompromised vision protection while delivering that effortlessly cool, timeless aesthetic admired by generations.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 20,
    title: "Braided Leather Belt",
    category: "accessories",
    brandName: "Artisan Goods",
    designerName: "Diego Costa",
    article: "Hand-woven from flexible vegetable-tanned leather, finished with a solid brass buckle that develops a unique patina over time. It provides a tactile, textured finish to any outfit, from tailored chinos to casual denim.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800"
  }
];

export async function GET() {
  return NextResponse.json(fashionCollection);
}
