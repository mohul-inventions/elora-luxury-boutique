export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'Royal Ethnic' | 'Modern Western' | 'Bridal Edit';
  price: number;
  image: string;
  badge: string;
  fabric: string;
  description: string;
  sizes: string[];
}

export interface LookbookItem {
  id: string;
  title: string;
  season: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
  caption: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  title: string;
  city: string;
  rating: number;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'royal-ethnic',
    title: 'Royal Ethnic Collection',
    subtitle: 'Heritage Zardozi & Handwoven Silks',
    description:
      'Regal silhouettes crafted in Banarasi brocade, velvet, and antique metallic zari—honouring centuries of royal Indian artistry.',
    image: '/images/collection-royal-ethnic.jpg',
    tag: '01 / HERITAGE',
  },
  {
    id: 'modern-western',
    title: 'Modern Western Wear',
    subtitle: 'Architectural Tailoring & Liquid Satin',
    description:
      'Sharp Bauhaus-inspired lines meet fluid silk crepe and sculptural draping for effortless evening authority.',
    image: '/images/collection-modern-western.jpg',
    tag: '02 / ATELIER',
  },
  {
    id: 'timeless-bridal',
    title: 'Timeless Bridal Edit',
    subtitle: 'Bespoke Couture & Hand-Beaded Veils',
    description:
      'Heirloom bridal creations tailored over 400 atelier hours in ivory organza, champagne tulle, and luminous pearl work.',
    image: '/images/collection-bridal-edit.jpg',
    tag: '03 / COUTURE',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'elora-01',
    name: 'Nizam Velvet & Zari Evening Gown',
    category: 'Royal Ethnic',
    price: 148000,
    image: '/images/product-1.jpg',
    badge: 'New Arrival',
    fabric: 'Pure Mulberry Silk Velvet',
    description:
      'Sculpted floor-length evening gown in deep royal plum velvet, finished with hand-couched metallic gold threadwork along the neckline.',
    sizes: ['XS', 'S', 'M', 'L', 'Bespoke'],
  },
  {
    id: 'elora-02',
    name: 'Chandni Handwoven Tissue Saree',
    category: 'Royal Ethnic',
    price: 112000,
    image: '/images/product-2.jpg',
    badge: 'New Arrival',
    fabric: 'Katan Silk & Real Zari',
    description:
      'Luminous champagne-gold tissue drape with an intricate handwoven pallu, paired with a tailored raw silk corset blouse.',
    sizes: ['Free Size', 'Bespoke'],
  },
  {
    id: 'elora-03',
    name: 'Bauhaus Ivory Silk Cape Suit',
    category: 'Modern Western',
    price: 94000,
    image: '/images/product-3.jpg',
    badge: 'New Arrival',
    fabric: '100% Italian Silk Crepe',
    description:
      'Architectural double-breasted ivory blazer with fluid wide-leg trousers and a brushed brass geometric clasp.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'elora-04',
    name: 'Amethyst Brocade Structured Sherwani',
    category: 'Royal Ethnic',
    price: 135000,
    image: '/images/product-4.jpg',
    badge: 'New Arrival',
    fabric: 'Banarasi Kimkhab Brocade',
    description:
      'Tailored amethyst-violet brocade jacket adorned with antique gold crest buttons and tonal silk-satin lapels.',
    sizes: ['S', 'M', 'L', 'Bespoke'],
  },
  {
    id: 'elora-05',
    name: 'Aurelia Liquid Satin Column Dress',
    category: 'Modern Western',
    price: 88000,
    image: '/images/product-5.jpg',
    badge: 'New Arrival',
    fabric: 'Heavyweight Bias-Cut Silk Satin',
    description:
      'Bias-cut champagne gold evening dress that skims the silhouette with delicate metallic chain straps and a draped cowl back.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'elora-06',
    name: 'Maharani Organza Gota Anarkali',
    category: 'Bridal Edit',
    price: 175000,
    image: '/images/product-6.jpg',
    badge: 'New Arrival',
    fabric: 'Hand-Loomed Silk Organza',
    description:
      'Twenty-four-kalidar royal silhouette featuring heritage gota patti and micro-pearl embroidery across the hem and dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'Bespoke'],
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Nocturne in Gold',
    season: 'Autumn / Winter Couture',
    image: '/images/lookbook-1.jpg',
    aspect: 'wide',
    caption: 'Liquid gold tailoring bathed in twilight architectural light.',
  },
  {
    id: 'lb-2',
    title: 'The Velvet Sovereign',
    season: 'Royal Heritage Campaign',
    image: '/images/hero-editorial.jpg',
    aspect: 'tall',
    caption: 'Deep royal purple drapery sculpted for grand evening entrances.',
  },
  {
    id: 'lb-3',
    title: 'Geometric Grace',
    season: 'Atelier Resort Edit',
    image: '/images/lookbook-2.jpg',
    aspect: 'square',
    caption: 'Bauhaus-inspired proportions softened by luminous silk.',
  },
  {
    id: 'lb-4',
    title: 'Ivory Monolith',
    season: 'Bridal Couture',
    image: '/images/collection-bridal-edit.jpg',
    aspect: 'tall',
    caption: 'Hand-beaded heirloom tulle crafted over 400 atelier hours.',
  },
  {
    id: 'lb-5',
    title: 'Zardozi Reverie',
    season: 'Festive Couture',
    image: '/images/collection-royal-ethnic.jpg',
    aspect: 'wide',
    caption: 'Intricate metallic embroidery echoing palace frescoes.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      'Wearing ÉLORA at my reception felt like stepping into living art. The weight of the silk, the precision of the zardozi, and the regal purple-and-gold palette left every guest speechless.',
    author: 'Ananya Singhania',
    title: 'Art Collector & Patron',
    city: 'New Delhi',
    rating: 5,
  },
  {
    id: 't-2',
    quote:
      'Rarely does a house balance architectural Western tailoring with such deep respect for Indian heritage craft. My bespoke ivory cape suit is the finest garment in my wardrobe.',
    author: 'Meera Kapoor-Vance',
    title: 'Creative Director',
    city: 'Mumbai & London',
    rating: 5,
  },
  {
    id: 't-3',
    quote:
      'From the private atelier fitting to the champagne-gold packaging, ÉLORA understands true luxury—quiet, confident, and unforgettable.',
    author: 'Rhea Oberoi',
    title: 'Bridal Client',
    city: 'Udaipur',
    rating: 5,
  },
];

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}
