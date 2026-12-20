// All site copy in one place. Every design variant renders this same content.
// Photos are self-hosted in public/img (WebP, from Pexels). BASE_URL keeps the paths right under the GitHub Pages sub-path.
const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}.webp`;

export const brand = {
  name: 'AG Agencies',
  city: 'Kolkata, West Bengal, India',
  phone: '+91 98765 43210',
  email: 'info@agagencies.in',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  linkedin: 'https://linkedin.com',
};

export const nav = [
  { name: 'About', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'For buyers', href: '#buyer' },
  { name: 'Partner with us', href: '#supplier' },
];

export const hero = {
  tag: 'Premium quality supplier in India',
  title: 'Garments, safety workwear & corporate gifting',
  body: 'AG Agencies is your trusted partner for high-quality supplies. Based in Kolkata, delivering reliable solutions to businesses across India.',
  primary: { label: 'Explore products', href: '#products' },
  secondary: { label: 'Get a quotation', href: '#buyer' },
  points: ['Premium quality', 'Pan-India delivery', 'Trusted partner'],
  image: { src: img('fabric'), alt: 'Rolls of fabric in many colours' },
};

export const about = {
  title: 'Who we are',
  p1: 'AG Agencies is a dynamic and modern supplier specializing in high-quality garments, safety workwear, corporate wear, and corporate gifting solutions.',
  p2: 'Though we are just starting out, our commitment to excellence, modern approach, and dedication to customer satisfaction set us apart. We believe in building lasting relationships through quality products and reliable service.',
  facts: [
    { title: 'Based in Kolkata', desc: 'Strategically located in the cultural and commercial hub of Eastern India.' },
    { title: 'Pan-India reach', desc: 'We ship our products to businesses and organizations across all of India.' },
    { title: 'Modern solutions', desc: 'A fresh, contemporary approach to traditional B2B supply chains.' },
  ],
  // A 14 s silent loop made with the Cinetic skill; source in film/.
  film: { src: `${import.meta.env.BASE_URL}film/ag-agencies.mp4`, poster: `${import.meta.env.BASE_URL}film/poster.jpg`, label: 'A short film: four fabric swatches name the product categories, then threads run from Kolkata across a map of India.' },
};

export const categories = [
  { slug: 'garments', title: 'Garments', description: 'High-quality fabrics and modern designs for everyday comfort and durability.', image: img('garments'), alt: 'A stack of folded shirts held in two hands' },
  { slug: 'safety', title: 'Safety workwear', description: 'Industry-standard protective gear ensuring safety without compromising mobility.', image: img('safety'), alt: 'A worker in a hi-vis vest and a yellow safety helmet' },
  { slug: 'corporate', title: 'Corporate wear', description: 'Professional and elegant uniforms that represent your brand with pride.', image: img('corporate'), alt: 'Navy and grey suit jackets on a rail' },
  { slug: 'gifting', title: 'Corporate gifting', description: 'Thoughtful and premium gifts to appreciate your clients and employees.', image: img('gifting'), alt: 'Three kraft gift boxes stacked, with a paper tag' },
];

// Cities on the cloth map, in the map sheet's own px (600 x 400). The first is home; distances on the cards are measured from it.
export const delivery = {
  mapTitle: 'India',
  hint: 'Click the map to unfold it. Drag the pin to a city.',
  places: [
    { id: 'kolkata', name: 'Kolkata', kind: 'Head office', x: 363, y: 181, note: 'The commercial hub of Eastern India. Every order starts here.' },
    { id: 'guwahati', name: 'Guwahati', kind: 'North-East India', x: 399, y: 139, note: 'Bulk orders ship here from Kolkata.' },
    { id: 'delhi', name: 'Delhi', kind: 'North India', x: 243, y: 111, side: 'left' as const, note: 'Bulk orders ship here from Kolkata.' },
    { id: 'ahmedabad', name: 'Ahmedabad', kind: 'West India', x: 193, y: 176, side: 'left' as const, note: 'Bulk orders ship here from Kolkata.' },
    { id: 'mumbai', name: 'Mumbai', kind: 'West India', x: 197, y: 221, side: 'left' as const, note: 'Bulk orders ship here from Kolkata.' },
    { id: 'hyderabad', name: 'Hyderabad', kind: 'South India', x: 257, y: 241, note: 'Bulk orders ship here from Kolkata.' },
    { id: 'bengaluru', name: 'Bengaluru', kind: 'South India', x: 247, y: 292, side: 'left' as const, note: 'Bulk orders ship here from Kolkata.' },
    { id: 'chennai', name: 'Chennai', kind: 'South India', x: 276, y: 291, note: 'Bulk orders ship here from Kolkata.' },
  ],
  trail: ['kolkata', 'guwahati', 'delhi', 'ahmedabad', 'mumbai', 'hyderabad', 'bengaluru', 'chennai'],
};


export const custom = {
  title: 'Need something custom?',
  body: 'Logo embroidery, printing, custom packaging and mixed orders. Tell our sourcing team what you need.',
  cta: { label: 'Contact sourcing team', href: '#buyer' },
  zipHint: 'Pull the zip',
};

export type Field = {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea';
  placeholder?: string;
  options?: string[];
  required?: boolean;
  full?: boolean;
};

const categoryOptions = categories.map((c) => c.title);

export const buyer = {
  // A pop-up paper scene made with the papercraft skill; a self-contained page in public/papercraft.
  scene: { src: `${import.meta.env.BASE_URL}papercraft/index.html`, title: 'A paper pop-up scene: the AG Agencies warehouse, a garment rail, safety workwear, a suit jacket, gift boxes and a delivery van' },
  tag: 'For bulk buyers & corporates',
  title: 'Get a custom quotation',
  body: "Looking for bulk supplies? Whether it's uniforms for your entire workforce or premium corporate gifts, we provide competitive pricing and tailored solutions.",
  whyTitle: 'Why buy from us?',
  why: [
    { title: 'Competitive bulk pricing', desc: 'Direct-from-source rates for large orders.' },
    { title: 'Custom branding', desc: 'Logo embroidery, printing, and custom packaging.' },
    { title: 'Quality assurance', desc: 'Rigorous checks on every single unit shipped.' },
    { title: 'Timely delivery', desc: 'Reliable logistics across all major Indian cities.' },
  ],
  fields: [
    { id: 'buyerName', label: 'Full name', type: 'text', placeholder: 'John Doe', required: true },
    { id: 'buyerCompany', label: 'Organization name', type: 'text', placeholder: 'Acme Corp', required: true },
    { id: 'buyerEmail', label: 'Work email', type: 'email', placeholder: 'john@company.com', required: true },
    { id: 'buyerPhone', label: 'Contact number', type: 'tel', placeholder: '+91 98765 43210', required: true },
    { id: 'buyerCategory', label: 'Product interest', type: 'select', options: categoryOptions, required: true },
    { id: 'buyerBudget', label: 'Estimated budget / target price', type: 'text', placeholder: 'e.g. ₹50,000 or ₹300/unit', required: true },
    { id: 'buyerMessage', label: 'Specific requirements (quantity, sizes, customization)', type: 'textarea', placeholder: 'Describe your bulk requirement in detail', full: true },
  ] as Field[],
  submit: 'Request custom quotation',
  success: { title: 'Quotation request sent', body: 'We have received your request. Our sales team will prepare a custom quote and contact you within 24 hours.', again: 'Send another request' },
};

export const supplier = {
  tag: 'For manufacturers & distributors',
  title: 'Grow your business with us',
  body: 'Are you a manufacturer or distributor of high-quality garments, safety gear, or corporate gifts? AG Agencies is expanding its network.',
  highlight: 'We welcome domestic and international partners, including suppliers from China and worldwide.',
  why: [
    { title: 'Global & nationwide reach', desc: 'Distribute your products across India and partner with a growing international network.' },
    { title: 'International partnerships', desc: 'Seamless onboarding for Chinese and global manufacturers with clear communication.' },
    { title: 'Growth opportunities', desc: 'Scale your manufacturing with our increasing corporate demand.' },
  ],
  fields: [
    { id: 'firstName', label: 'Contact person', type: 'text', placeholder: 'Full name', required: true },
    { id: 'company', label: 'Company name', type: 'text', placeholder: 'Manufacturer Ltd', required: true },
    { id: 'country', label: 'Country', type: 'text', placeholder: 'India, China, ...', required: true },
    { id: 'email', label: 'Business email', type: 'email', placeholder: 'sales@company.com', required: true },
    { id: 'phone', label: 'Phone number', type: 'tel', placeholder: '+91 / +86 ...', required: true },
    { id: 'category', label: 'Product category', type: 'select', options: categoryOptions, required: true },
    { id: 'pricing', label: 'Quotation range (per unit)', type: 'text', placeholder: 'e.g. ₹150 to ₹400' },
    { id: 'gstNumber', label: 'GST number (if in India)', type: 'text', placeholder: '22AAAAA0000A1Z5' },
    { id: 'message', label: 'Capacity & pricing details', type: 'textarea', placeholder: 'Monthly capacity, MOQ, lead times, certifications', full: true },
  ] as Field[],
  submit: 'Apply as a supplier',
  success: { title: 'Application received', body: 'Our sourcing team will review your profile and reach out within a few working days.', again: 'Send another application' },
  image: { src: img('factory'), alt: 'Two workers rolling fabric in a garment factory' },
  globeLabel: 'The Earth, drawn in small signs, turning',
};

export const footer = {
  blurb: 'Your trusted partner for garments, safety workwear, and corporate gifting. Delivering excellence across India.',
  quickLinks: [{ name: 'Home', href: '#home' }, ...nav],
  credits: 'Photos: Pexels.',
  // Made with the Devault ASCII generator from the corporate wear photo; the characters are the letters of the brand name.
  ascii: { src: `${import.meta.env.BASE_URL}img/ascii-rail.webp`, alt: 'A rail of suit jackets, drawn in the letters of the name AG Agencies' },
};
