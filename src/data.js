
export const SITE = {
  whatsapp: '923021714251',
  email: 'bloomandpearls890@gmail.com',
  instagram: 'https://www.instagram.com/bloom.pearls/'
};

export const colors = {
  Blush: '#E8C1C4',
  Mauve: '#9A5A8C',
  Ivory: '#F6E7D2',
  Plum: '#5E1F4B',
  Red: '#A8324A'
};

const p = (id, name, cat, art, color, text, image = '') => ({
  id,
  name,
  cat,
  art,
  color,
  text,
  price: null,
  image
});

export const cats = [
  'Customizable Gajray',
  'Handmade Jewellery',
  'Customized Jewellery',
  'Floral Hair Accessories',
  'Pearl Accessories',
  'Special Occasion Collections'
];

export const products = [
  p(
    'rose-gajra',
    'Rose Whisper Gajra',
    cats[0],
    'ring',
    'Blush',
    'A soft floral gajra threaded with pearls, made in the colours you choose.',
    '/products/rose-gajra.webp.jpeg'
  ),

  p(
    'petal-necklace',
    'Petal Garland Necklace',
    cats[1],
    'necklace',
    'Mauve',
    'Handmade blossoms resting on a delicate pearl strand.',
    '/products/petal%20jewelery%20set.jpeg'
  ),

  p(
    'name-bracelet',
    'Your Story Bracelet',
    cats[2],
    'bracelet',
    'Plum',
    'A bracelet designed around your colours, initials or occasion.',
    '/products/name%20bracelet.jpeg'
  ),

  p(
    'bloom-clip',
    'Bloom Hair Clip',
    cats[3],
    'clip',
    'Blush',
    'A little cluster of flowers to finish a braid or bun.'
  ),

  p(
    'pearl-drops',
    'Pearl Drop Earrings',
    cats[4],
    'earrings',
    'Ivory',
    'Graceful pearl drops with a tiny floral crown.',
    '/products/pearl-drops.webp.jpeg'
  ),

  p(
    'celebration-set',
    'Celebration Floral Set',
    cats[5],
    'set',
    'Red',
    'A coordinated necklace and earrings for mehndi, nikah and parties.',
    '/products/celebration-set.webp.jpeg'
  )
];

export const faqs = [
  [
    'How do I place an order?',
    'Add pieces to your cart or use the custom form, then send the prepared message on WhatsApp. We confirm price, timing and delivery there.'
  ],

  [
    'Can I choose colours?',
    'Yes. Pick a colour on any product, or describe your palette in a custom request.'
  ],

  [
    'How do I pay?',
    'No payment is taken on this website. Payment is arranged directly after your order is confirmed.'
  ],

  [
    'How long does an order take?',
    'It depends on the design and date. Share your occasion date and we will confirm before you commit.'
  ]
];
