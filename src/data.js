export const SITE = {
  whatsapp: '923021714255',
  email: 'hello@example.com',
  instagram: 'https://www.instagram.com/bloom.pearls?hvrq=aWJ5azZpdjZyb242'
};

export const colors = {
  Blush: '#E8C1C4',
  Mauve: '#9A5A8C',
  Ivory: '#FBF7F0',
  Plum: '#5E1F4B',
  Red: '#A8324A'
};

const p = (id, name, cat, art, color, text) => ({
  id, name, cat, art, color, text, price: null, image: ''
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
  p('rose-gajra', 'Rose Whisper Gajra', cats[0], 'ring', 'Blush',
    'A soft floral gajra threaded with pearls.'),
  p('petal-necklace', 'Petal Garland Necklace', cats[1], 'necklace', 'Mauve',
    'Handmade blossoms resting on a delicate pearl strand.'),
  p('name-bracelet', 'Your Story Bracelet', cats[2], 'bracelet', 'Plum',
    'A bracelet designed around your colours and initials.'),
  p('bloom-clip', 'Bloom Hair Clip', cats[3], 'clip', 'Blush',
    'A beautiful floral accessory for your hair.'),
  p('pearl-drops', 'Pearl Drop Earrings', cats[4], 'earrings', 'Ivory',
    'Graceful pearl drops with a tiny floral crown.'),
  p('celebration-set', 'Celebration Floral Set', cats[5], 'set', 'Red',
    'A coordinated floral set for special occasions.')
];

export const faqs = [
  ['How do I place an order?',
   'Add your favourite pieces to the cart or send us a custom request on WhatsApp.'],
  ['Can I choose colours?',
   'Yes! You can choose colours according to your preference.'],
  ['How do I pay?',
   'Payment details are shared directly after your order is confirmed.'],
  ['How long does an order take?',
   'Delivery time depends on your design and occasion.']
];