// All site copy in one place. Every design variant renders this same content.
const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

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
  image: img('1489987707025-afc232f7ea0f', 1800),
  images: [
    img('1523381210434-271e8be1f52b', 900),
    img('1541888946425-d81bb19240f5', 900),
    img('1507679799987-c73779587ccf', 900),
  ],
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
  images: [img('1542744173-8e7e53415bb0', 900), img('1604147706283-d7119b5b822c', 900)],
};

export const categories = [
  { slug: 'garments', title: 'Garments', description: 'High-quality fabrics and modern designs for everyday comfort and durability.', image: img('1562157873-818bc0726f68', 900), portrait: img('1521572163474-6864f9cf17ab', 900) },
  { slug: 'safety', title: 'Safety workwear', description: 'Industry-standard protective gear ensuring safety without compromising mobility.', image: img('1504328345606-18bbc8c9d7d1', 900), portrait: img('1504307651254-35680f356dfd', 900) },
  { slug: 'corporate', title: 'Corporate wear', description: 'Professional and elegant uniforms that represent your brand with pride.', image: img('1596755094514-f87e34085b2c', 900), portrait: img('1507679799987-c73779587ccf', 900) },
  { slug: 'gifting', title: 'Corporate gifting', description: 'Thoughtful and premium gifts to appreciate your clients and employees.', image: img('1513201099705-a9746e1e201f', 900), portrait: img('1549465220-1a8b9238cd48', 900) },
];

export const custom = {
  title: 'Need something custom?',
  body: 'Logo embroidery, printing, custom packaging and mixed orders. Tell our sourcing team what you need.',
  cta: { label: 'Contact sourcing team', href: '#buyer' },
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
  steps: [
    { title: 'Your details', ids: ['buyerName', 'buyerCompany', 'buyerEmail', 'buyerPhone'] },
    { title: 'Your order', ids: ['buyerCategory', 'buyerBudget', 'buyerMessage'] },
  ],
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
  steps: [
    { title: 'Your company', ids: ['firstName', 'company', 'country', 'email', 'phone'] },
    { title: 'Your products', ids: ['category', 'pricing', 'gstNumber', 'message'] },
  ],
  submit: 'Apply as a supplier',
  success: { title: 'Application received', body: 'Our sourcing team will review your profile and reach out within a few working days.', again: 'Send another application' },
  image: img('1521791136064-7986c2920216', 1200),
};

export const footer = {
  blurb: 'Your trusted partner for garments, safety workwear, and corporate gifting. Delivering excellence across India.',
  quickLinks: [{ name: 'Home', href: '#home' }, ...nav],
};
