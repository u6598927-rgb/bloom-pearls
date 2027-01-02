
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

const img = (filename) => `${import.meta.env.BASE_URL}products/${filename}`;

const getEstimatedPrice = (name, art) => {
  const n = name.toLowerCase();

  if (n.includes('bouquet')) return 3499;
  if (n.includes('kaleera')) return 3999;
  if (n.includes('garland') || n.includes('malla')) return 2999;
  if (n.includes('gajra')) return 1599;
  if (art === 'clip') return 999;
  if (art === 'earrings') return 1299;
  if (art === 'bracelet') return 1499;
  if (art === 'necklace') return 2299;
  if (art === 'ring') return 1599;
  if (art === 'bag') return 2499;
  if (art === 'set') return 2799;

  return 1499;
};

const p = (id, name, cat, art, color, text, image = '') => ({
  id, name, cat, art, color, text,
  price: getEstimatedPrice(name, art),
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
  // EXISTING 6 PRODUCTS — unchanged

  p('rose-gajra', 'Rose Whisper Gajra', cats[0], 'ring', 'Blush',
    'A soft floral gajra threaded with pearls, made in the colours you choose.',
    img('rose-gajra.webp.jpeg')),

  p('petal-necklace', 'Petal Garland Necklace', cats[1], 'necklace', 'Mauve',
    'Handmade blossoms resting on a delicate pearl strand.',
    img('petal jewelery set.jpeg')),

  p('name-bracelet', 'Your Story Bracelet', cats[2], 'bracelet', 'Plum',
    'A bracelet designed around your colours, initials or occasion.',
    img('name bracelet.jpeg')),

  p('bloom-clip', 'Bloom Hair Clip', cats[3], 'clip', 'Blush',
    'A little cluster of flowers to finish a braid or bun.',
    img('pink-floral-hair-accessories-model.jpeg')),

  p('pearl-drops', 'Pearl Drop Earrings', cats[4], 'earrings', 'Ivory',
    'Graceful pearl drops with a tiny floral crown.',
    img('pearl-drops.webp.jpeg')),

  p('celebration-set', 'Celebration Floral Set', cats[5], 'set', 'Red',
    'A coordinated necklace and earrings for mehndi, nikah and parties.',
    img('celebration-set.webp.jpeg')),

  // GAJRAY AND GARLANDS

  p('maroon-gajra', 'Maroon Floral Gajra', cats[0], 'ring', 'Plum',
    'A beautiful maroon floral gajra.',
    img('maroon-floral-gajra.jpeg')),

  p('red-gajra', 'Red Floral Gajra', cats[0], 'ring', 'Red',
    'A traditional red floral gajra.',
    img('red-floral-gajra.jpeg')),

  p('maroon-garland-bundle', 'Maroon Garland Bundle', cats[0], 'set', 'Plum',
    'A coordinated bundle of maroon floral garlands.',
    img('maroon-floral-garland-bundle.jpeg')),

  p('maroon-garland-closeup', 'Maroon Garland Detail', cats[0], 'set', 'Plum',
    'Detailed floral garland design.',
    img('maroon-floral-garland-bundle-closeup.jpeg')),

  p('maroon-white-garland', 'Maroon White Garland', cats[0], 'set', 'Ivory',
    'A lovely combination of maroon and white flowers.',
    img('maroon-white-floral-garland.jpeg')),

  p('maroon-white-garland-set', 'Maroon White Garland Set', cats[0], 'set', 'Ivory',
    'Matching floral garland accessories.',
    img('maroon-white-floral-garland-set.jpeg')),

  p('pink-hanging-garland', 'Pink Hanging Garland', cats[0], 'set', 'Blush',
    'A delicate pink hanging floral garland.',
    img('pink-floral-long-hanging-garland.jpeg')),

  p('pink-white-garland', 'Pink White Garland Set', cats[0], 'set', 'Blush',
    'A soft pink and white floral garland set.',
    img('pink-white-floral-garland-set.jpeg')),

  p('red-floral-garland', 'Red Floral Garland', cats[0], 'set', 'Red',
    'A classic red floral garland.',
    img('red-floral-garland.jpeg')),

  // BRIDAL KALEERAS

  p('blue-kaleera', 'Blue Floral Bridal Kaleera', cats[1], 'set', 'Blush',
    'A beautiful blue floral bridal kaleera design.',
    img('blue-floral-bridal-kaleera.jpeg')),

  p('colorful-kaleera', 'Colorful Kaleera Collection', cats[1], 'set', 'Red',
    'A colorful collection of floral kaleera designs.',
    img('colorful-floral-kaleera-collection.jpeg')),

  p('dark-green-kaleera', 'Dark Green Gold Kaleera', cats[1], 'set', 'Plum',
    'Dark green and gold bridal kaleera pair.',
    img('dark-green-gold-kaleera-pair.jpeg')),

  p('dark-green-kaleera-detail', 'Dark Green Kaleera Detail', cats[1], 'set', 'Plum',
    'A close-up of the dark green kaleera design.',
    img('dark-green-kaleera-closeup.jpeg')),

  p('green-gold-kaleera', 'Green Gold Bridal Kaleera', cats[1], 'set', 'Blush',
    'Green and gold floral bridal kaleera.',
    img('green-gold-bridal-kaleera.jpeg')),

  p('green-gold-kaleera-detail', 'Green Gold Kaleera Detail', cats[1], 'set', 'Blush',
    'A detailed look at green and gold kaleera.',
    img('green-gold-kaleera-closeup.jpeg')),

  p('red-cream-kaleera', 'Red Cream Bridal Kaleera', cats[1], 'set', 'Red',
    'A red and cream bridal kaleera set.',
    img('red-cream-bridal-kaleera-set.jpeg')),

  p('red-kaleera', 'Red Floral Kaleera', cats[1], 'set', 'Red',
    'Traditional red floral kaleera set.',
    img('red-floral-kaleera-set.jpeg')),

  p('silver-kaleera', 'Silver Grey Bridal Kaleera', cats[1], 'set', 'Ivory',
    'An elegant silver grey bridal kaleera.',
    img('silver-grey-bridal-kaleera.jpeg')),

  // FLORAL JEWELLERY

  p('bridal-floral-look', 'Bridal Floral Jewellery Look', cats[1], 'set', 'Blush',
    'A coordinated floral bridal jewellery look.',
    img('bridal-floral-jewellery-look.jpeg')),

  p('colorful-accessories', 'Colorful Floral Accessories', cats[1], 'set', 'Red',
    'A colorful floral accessories collection.',
    img('colorful-floral-accessories-display.jpeg')),

  p('maroon-hand-accessories', 'Maroon Hand Accessory Set', cats[1], 'set', 'Plum',
    'A maroon floral hand accessory set.',
    img('maroon-floral-hand-accessory-set.jpeg')),

  p('maroon-hand-jewellery', 'Maroon Floral Hand Jewellery', cats[1], 'bracelet', 'Plum',
    'Beautiful maroon floral hand jewellery.',
    img('maroon-floral-hand-jewellery.jpeg')),

  p('maroon-wrist-jewellery', 'Maroon Wrist Jewellery', cats[1], 'bracelet', 'Plum',
    'A floral wrist jewellery design.',
    img('maroon-floral-wrist-jewellery.jpeg')),

  p('navy-white-wrist', 'Navy White Wrist Accessories', cats[1], 'bracelet', 'Ivory',
    'Navy and white floral wrist accessories.',
    img('navy-white-floral-wrist-accessories.jpeg')),

  p('orange-pink-jewellery', 'Orange Pink Floral Jewellery', cats[1], 'set', 'Red',
    'A bright orange and pink floral jewellery design.',
    img('orange-pink-floral-jewellery-pieces.jpeg')),

  p('pink-coordinated-set', 'Pink Coordinated Jewellery Set', cats[1], 'set', 'Blush',
    'A coordinated pink floral jewellery set.',
    img('pink-floral-jewellery-coordinated-set.jpeg')),

  p('pink-jewellery-display', 'Pink Floral Jewellery Display', cats[1], 'set', 'Blush',
    'A beautiful pink floral jewellery collection.',
    img('pink-floral-jewellery-display.jpeg')),

  p('pink-jewellery-set', 'Pink Floral Jewellery Set', cats[1], 'set', 'Blush',
    'A handmade pink floral jewellery set.',
    img('pink-floral-jewellery-set.jpeg')),

  p('pink-green-hand-jewellery', 'Pink Green Hand Jewellery', cats[1], 'bracelet', 'Blush',
    'Pink and green floral hand jewellery.',
    img('pink-green-floral-hand-jewellery.jpeg')),

  p('pink-yellow-jewellery', 'Pink Yellow Floral Set', cats[1], 'set', 'Blush',
    'A cheerful pink and yellow floral jewellery set.',
    img('pink-yellow-floral-jewellery-set.jpeg')),

  p('purple-jewellery', 'Purple Floral Jewellery Set', cats[1], 'set', 'Mauve',
    'A lovely purple floral jewellery design.',
    img('purple-floral-jewellery-set.jpeg')),

  p('red-yellow-necklace', 'Red Yellow Floral Necklace', cats[1], 'necklace', 'Red',
    'A red and yellow floral necklace set.',
    img('red-yellow-floral-necklace-set.jpeg')),

  p('white-maroon-wrist', 'White Maroon Wrist Accessory', cats[1], 'bracelet', 'Ivory',
    'White and maroon floral wrist accessory.',
    img('white-maroon-floral-wrist-accessory.jpeg')),

  p('yellow-maroon-set', 'Yellow Maroon Floral Set', cats[1], 'set', 'Red',
    'A yellow and maroon floral jewellery set.',
    img('yellow-maroon-floral-jewellery-set.jpeg')),

  p('yellow-maroon-set-alt', 'Yellow Maroon Floral Set II', cats[1], 'set', 'Red',
    'Another beautiful yellow and maroon combination.',
    img('yellow-maroon-floral-jewellery-set-alt.jpeg')),

  p('yellow-pink-set', 'Yellow Pink Floral Set', cats[1], 'set', 'Blush',
    'A bright yellow and pink floral jewellery set.',
    img('yellow-pink-floral-jewellery-set.jpeg')),

  // HAIR ACCESSORIES

  p('pink-hair-back-view', 'Pink Rose Hair Accessories', cats[3], 'clip', 'Blush',
    'Pink rose hair accessories for a special occasion.',
    img('pink-rose-hair-accessories-back-view.jpeg')),

  // BOUQUETS AND SPECIAL OCCASIONS

  p('champagne-bouquet', 'Champagne Rose Bouquet', cats[5], 'bouquet', 'Ivory',
    'A beautiful champagne rose bouquet.',
    img('champagne-rose-bridal-bouquet.jpeg')),

  p('champagne-bouquet-alt', 'Champagne Rose Bouquet Detail', cats[5], 'bouquet', 'Ivory',
    'A detailed champagne rose bouquet design.',
    img('champagne-rose-bouquet-alt.jpeg')),

  p('cream-brown-bouquet', 'Cream Brown Rose Bouquet', cats[5], 'bouquet', 'Ivory',
    'A soft cream and brown bridal bouquet.',
    img('cream-brown-rose-bridal-bouquet.jpeg')),

  p('dark-green-bouquet', 'Dark Green Rose Bouquet', cats[5], 'bouquet', 'Plum',
    'A dark green rose bridal bouquet.',
    img('dark-green-rose-bridal-bouquet.jpeg')),

  p('dusty-pink-bouquet', 'Dusty Pink Rose Bouquet', cats[5], 'bouquet', 'Blush',
    'A dusty pink rose bridal bouquet.',
    img('dusty-pink-rose-bridal-bouquet.jpeg')),

  p('dusty-pink-bouquet-alt', 'Dusty Pink Bouquet Detail', cats[5], 'bouquet', 'Blush',
    'A soft dusty pink bouquet design.',
    img('dusty-pink-rose-bouquet-alt.jpeg')),

  p('maroon-pink-bouquet', 'Maroon Pink Bridal Bouquet', cats[5], 'bouquet', 'Plum',
    'A maroon and pink bridal bouquet.',
    img('maroon-pink-bridal-bouquet.jpeg')),

  p('maroon-rose-closeup', 'Maroon Rose Bouquet Closeup', cats[5], 'bouquet', 'Plum',
    'A close-up of a maroon rose bouquet.',
    img('maroon-rose-bouquet-closeup.jpeg')),

  p('maroon-rose-gold', 'Maroon Rose Gold Hanging Bouquet', cats[5], 'bouquet', 'Plum',
    'A maroon rose bouquet with gold details.',
    img('maroon-rose-bouquet-gold-hanging.jpeg')),

  p('maroon-rose-pearl', 'Maroon Rose Pearl Handle Bouquet', cats[5], 'bouquet', 'Plum',
    'A maroon rose bouquet with pearl handle.',
    img('maroon-rose-bouquet-pearl-handle.jpeg')),

  p('maroon-rose-white-handle', 'Maroon Rose White Handle Bouquet', cats[5], 'bouquet', 'Plum',
    'A maroon rose bouquet with white handle.',
    img('maroon-rose-bouquet-white-handle.jpeg')),

  p('maroon-bridal-bouquet', 'Maroon Rose Bridal Bouquet', cats[5], 'bouquet', 'Plum',
    'A classic maroon rose bridal bouquet.',
    img('maroon-rose-bridal-bouquet.jpeg')),

  p('maroon-round-bouquet', 'Maroon Round Rose Bouquet', cats[5], 'bouquet', 'Plum',
    'A round maroon rose bouquet.',
    img('maroon-rose-round-bouquet.jpeg')),

  p('orange-bouquet', 'Orange Rose Decorative Bouquet', cats[5], 'bouquet', 'Red',
    'A decorative orange rose bouquet.',
    img('orange-rose-decorative-bouquet.jpeg')),

  p('pink-rose-bouquet', 'Pink Rose Bridal Bouquet', cats[5], 'bouquet', 'Blush',
    'A soft pink rose bridal bouquet.',
    img('pink-rose-bridal-bouquet.jpeg')),

  p('purple-bouquet', 'Purple Rose Floral Bouquet', cats[5], 'bouquet', 'Mauve',
    'A purple rose floral bouquet.',
    img('purple-rose-floral-bouquet.jpeg')),

  p('purple-hand-bouquet', 'Purple Rose Handheld Bouquet', cats[5], 'bouquet', 'Mauve',
    'A beautiful handheld purple rose bouquet.',
    img('purple-rose-handheld-bouquet.jpeg')),

  p('red-handle-bouquet', 'Red Rose Red Handle Bouquet', cats[5], 'bouquet', 'Red',
    'A red rose bouquet with matching handle.',
    img('red-rose-bouquet-red-handle.jpeg')),

  p('red-bridal-bouquet', 'Red Rose Bridal Bouquet', cats[5], 'bouquet', 'Red',
    'A classic red rose bridal bouquet.',
    img('red-rose-bridal-bouquet.jpeg')),

  p('white-green-bouquet', 'White Green Rose Bouquet', cats[5], 'bouquet', 'Ivory',
    'A fresh-looking white and green rose bouquet.',
    img('white-green-rose-bouquet.jpeg')),

  p('white-maroon-bouquet', 'White Maroon Bridal Bouquet', cats[5], 'bouquet', 'Ivory',
    'A white and maroon bridal bouquet.',
    img('white-maroon-bridal-bouquet.jpeg')),

  p('white-rose-closeup', 'White Rose Bouquet Closeup', cats[5], 'bouquet', 'Ivory',
    'A detailed white rose bouquet.',
    img('white-rose-bouquet-closeup.jpeg')),

  p('white-rose-bridal', 'White Rose Bridal Bouquet', cats[5], 'bouquet', 'Ivory',
    'An elegant white rose bridal bouquet.',
    img('white-rose-bridal-bouquet.jpeg')),

  // OTHER SPECIAL ACCESSORIES AND DECOR

  p('dusty-pink-bow', 'Dusty Pink Rose Bow Decor', cats[5], 'set', 'Blush',
    'Dusty pink rose decorative bow.',
    img('dusty-pink-rose-bow-decor.jpeg')),

  p('maroon-wedding-display', 'Maroon Floral Wedding Display', cats[5], 'set', 'Plum',
    'A maroon floral wedding decor display.',
    img('maroon-floral-wedding-decor-display.jpeg')),

  p('rose-handbag', 'Rose Handbag', cats[4], 'bag', 'Blush',
    'A decorative rose-inspired handbag.',
    img('rose handbag.jpeg')),

 
  p('orange-pink-display', 'Orange Pink Floral Display', cats[5], 'set', 'Red',
    'A colorful floral display for special occasions.',
    img('orange-pink-floral-jewellery-pieces.jpeg')),

  // NEW 12 PRODUCTS

  p('blue-flower-earrings', 'Blue Flower Earrings', cats[1], 'earrings', 'Blush',
    'Beautiful handmade blue floral earrings.',
    img('blue-flower-earrings.jpg')),

  p('burgundy-potli', 'Burgundy Floral Potli Bag', cats[5], 'bag', 'Plum',
    'A beautiful burgundy floral potli bag.',
    img('burgundy-flower-potli-bag.jpg')),

  p('maroon-hair-gajra', 'Maroon Flower Hair Gajra', cats[3], 'set', 'Plum',
    'Elegant maroon floral hair gajra.',
    img('maroon-flower-hair-gajra.jpg')),

  p('multicolor-earrings', 'Multicolor Flower Earrings', cats[1], 'earrings', 'Red',
    'Colorful handmade floral earrings.',
    img('multicolor-flower-earrings.jpg')),

  p('olive-potli', 'Olive Green Floral Potli', cats[5], 'bag', 'Plum',
    'An olive green floral potli bag.',
    img('olive-green-flower-potli-bag.jpg')),

  p('pink-rose-clips', 'Pink Rose Hair Clips', cats[3], 'clip', 'Blush',
    'Pretty pink rose hair clips.',
    img('pink-rose-hair-clips.jpg')),

  p('pink-rose-strings', 'Pink Rose Hair Strings', cats[3], 'set', 'Blush',
    'Delicate pink rose hair strings.',
    img('pink-rose-hair-strings.jpg')),

  p('pink-pearl-accessory', 'Pink Rose Pearl Hair Accessory', cats[4], 'clip', 'Blush',
    'Pink rose and pearl hair accessory.',
    img('pink-rose-pearl-hair-accessory.jpg')),

  p('red-rose-gajra-round', 'Red Rose Round Gajra', cats[0], 'ring', 'Red',
    'Traditional round red rose gajra.',
    img('red-rose-gajra-round.jpg')),

  p('red-rose-gajra-worn', 'Red Rose Gajra Style', cats[0], 'ring', 'Red',
    'A beautiful red rose gajra style.',
    img('red-rose-gajra-worn.jpg')),

  p('red-rose-gajra-new', 'Red Rose Floral Gajra', cats[0], 'ring', 'Red',
    'Handmade red rose floral gajra.',
    img('red-rose-gajra.jpg')),

  p('red-rose-hair-clips', 'Red Rose Hair Clips Set', cats[3], 'clip', 'Red',
    'A lovely set of red rose hair clips.',
    img('red-rose-hair-clips-set.jpg'))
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
