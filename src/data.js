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

const p = (id, name, cat, art, color, text, image = '', collection = cat, subcategory = '') => ({
  id, name, cat, art, color, text, price: null, image, collection, subcategory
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
  p('green-gold-bridal-kaleera-jpeg', 'Green & Gold Bridal Kaleera', 'Artificial Floral Jewellery', 'kaleera', 'Mauve', 'Green floral kaleera with gold accents', '/bloom-pearls/products/green-gold-bridal-kaleera.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('dark-green-gold-kaleera-pair-jpeg', 'Dark Green & Gold Kaleera Pair', 'Artificial Floral Jewellery', 'kaleera', 'Mauve', 'Dark green hanging kaleeras', '/bloom-pearls/products/dark-green-gold-kaleera-pair.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('blue-floral-bridal-kaleera-jpeg', 'Blue Floral Bridal Kaleera', 'Artificial Floral Jewellery', 'kaleera', 'Plum', 'Blue floral hanging kaleera', '/bloom-pearls/products/blue-floral-bridal-kaleera.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('colorful-floral-kaleera-collection-jpeg', 'Colorful Floral Kaleera Collection', 'Artificial Floral Jewellery', 'kaleera', 'Ivory', 'Multiple colorful kaleeras shown together', '/bloom-pearls/products/colorful-floral-kaleera-collection.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('red-cream-bridal-kaleera-set-jpeg', 'Red & Cream Bridal Kaleera Set', 'Artificial Floral Jewellery', 'kaleera', 'Red', 'Two-tone floral kaleera set', '/bloom-pearls/products/red-cream-bridal-kaleera-set.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('green-gold-kaleera-closeup-jpeg', 'Green & Gold Kaleera – Close-up', 'Artificial Floral Jewellery', 'kaleera', 'Mauve', 'Similar view to image 1', '/bloom-pearls/products/green-gold-kaleera-closeup.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('dark-green-kaleera-closeup-jpeg', 'Dark Green Kaleera – Close-up', 'Artificial Floral Jewellery', 'kaleera', 'Mauve', 'Similar view to image 2', '/bloom-pearls/products/dark-green-kaleera-closeup.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('silver-grey-bridal-kaleera-jpeg', 'Silver Grey Bridal Kaleera', 'Artificial Floral Jewellery', 'kaleera', 'Ivory', 'Grey/silver floral hanging kaleera', '/bloom-pearls/products/silver-grey-bridal-kaleera.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('red-floral-kaleera-set-jpeg', 'Red Floral Kaleera Set', 'Artificial Floral Jewellery', 'kaleera', 'Red', 'Red floral hanging pieces', '/bloom-pearls/products/red-floral-kaleera-set.jpeg', 'Artificial Floral Jewellery', 'Long Bridal Kaleeras'),
  p('pink-floral-jewellery-set-jpeg', 'Pink Floral Jewellery Set', 'Artificial Floral Jewellery', 'set', 'Blush', 'Matching floral necklace and earrings', '/bloom-pearls/products/pink-floral-jewellery-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('orange-pink-floral-jewellery-pieces-jpeg', 'Orange & Pink Floral Jewellery Pieces', 'Artificial Floral Jewellery', 'set', 'Blush', 'Individual matching floral accessories', '/bloom-pearls/products/orange-pink-floral-jewellery-pieces.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('yellow-pink-floral-jewellery-set-jpeg', 'Yellow & Pink Floral Jewellery Set', 'Artificial Floral Jewellery', 'set', 'Blush', 'Coordinated floral pieces', '/bloom-pearls/products/yellow-pink-floral-jewellery-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('red-yellow-floral-necklace-set-jpeg', 'Red & Yellow Floral Necklace Set', 'Artificial Floral Jewellery', 'necklace', 'Red', 'Necklace with matching earrings', '/bloom-pearls/products/red-yellow-floral-necklace-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('yellow-maroon-floral-jewellery-set-jpeg', 'Yellow & Maroon Floral Jewellery Set', 'Artificial Floral Jewellery', 'set', 'Plum', 'Matching floral pieces', '/bloom-pearls/products/yellow-maroon-floral-jewellery-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('bridal-floral-jewellery-look-jpeg', 'Bridal Floral Jewellery Look', 'Artificial Floral Jewellery', 'set', 'Ivory', 'Jewellery shown on a model', '/bloom-pearls/products/bridal-floral-jewellery-look.jpeg', 'Artificial Floral Jewellery', 'All Artificial Floral Jewellery'),
  p('pink-green-floral-hand-jewellery-jpeg', 'Pink & Green Floral Hand Jewellery', 'Artificial Floral Jewellery', 'hand-jewellery', 'Blush', 'Floral hand adornment; confirm exact use', '/bloom-pearls/products/pink-green-floral-hand-jewellery.jpeg', 'Artificial Floral Jewellery', 'Artificial Hair Accessories'),
  p('pink-floral-jewellery-coordinated-set-jpeg', 'Pink Floral Coordinated Jewellery Set', 'Artificial Floral Jewellery', 'set', 'Blush', 'Matching floral ornaments', '/bloom-pearls/products/pink-floral-jewellery-coordinated-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('floral-jewellery-reference-screenshot-jpeg', 'Floral Jewellery Reference Screenshot', 'Artificial Floral Jewellery', 'set', 'Ivory', 'Screenshot rather than a clean product photo; consider replacing', '/bloom-pearls/products/floral-jewellery-reference-screenshot.jpeg', 'Artificial Floral Jewellery', 'All Artificial Floral Jewellery'),
  p('maroon-floral-gajra-jpeg', 'Maroon Floral Gajra', 'Artificial Floral Jewellery', 'gajra', 'Plum', 'Round floral gajra shown hanging', '/bloom-pearls/products/maroon-floral-gajra.jpeg', 'Artificial Floral Jewellery', 'Artificial Gajras'),
  p('red-floral-gajra-jpeg', 'Red Floral Gajra', 'Artificial Floral Jewellery', 'gajra', 'Red', 'Red round floral gajra', '/bloom-pearls/products/red-floral-gajra.jpeg', 'Artificial Floral Jewellery', 'Artificial Gajras'),
  p('white-maroon-floral-wrist-accessory-jpeg', 'White & Maroon Floral Wrist Accessory', 'Artificial Floral Jewellery', 'bracelet', 'Plum', 'Exact product type unclear from photo; verify', '/bloom-pearls/products/white-maroon-floral-wrist-accessory.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('maroon-floral-garland-bundle-jpeg', 'Maroon Floral Garland Bundle', 'Artificial Floral Jewellery', 'garland', 'Plum', 'Multiple garlands grouped together', '/bloom-pearls/products/maroon-floral-garland-bundle.jpeg', 'Artificial Floral Jewellery', 'Artificial Garlands & Mallas'),
  p('maroon-floral-hand-accessory-set-jpeg', 'Maroon Floral Hand Accessory Set', 'Artificial Floral Jewellery', 'hand-jewellery', 'Plum', 'Floral pieces displayed on a hand', '/bloom-pearls/products/maroon-floral-hand-accessory-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('maroon-floral-hand-jewellery-jpeg', 'Maroon Floral Hand Jewellery', 'Artificial Floral Jewellery', 'hand-jewellery', 'Plum', 'Floral hand adornment', '/bloom-pearls/products/maroon-floral-hand-jewellery.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('purple-rose-floral-bouquet-jpeg', 'Purple Rose Floral Bouquet', 'Wedding Essentials', 'bouquet', 'Mauve', 'Bouquet-style floral arrangement; exact use to confirm', '/bloom-pearls/products/purple-rose-floral-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('colorful-floral-accessories-display-jpeg', 'Colorful Floral Accessories Display', 'Artificial Floral Jewellery', 'set', 'Ivory', 'Mixed product display; not a single product', '/bloom-pearls/products/colorful-floral-accessories-display.jpeg', 'Artificial Floral Jewellery', 'All Artificial Floral Jewellery'),
  p('orange-rose-decorative-bouquet-jpeg', 'Orange Rose Decorative Bouquet', 'Wedding Essentials', 'bouquet', 'Red', 'Small rose bouquet with ribbon', '/bloom-pearls/products/orange-rose-decorative-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('maroon-white-floral-garland-set-jpeg', 'Maroon & White Floral Garland Set', 'Artificial Floral Jewellery', 'garland', 'Plum', 'Multiple long garlands', '/bloom-pearls/products/maroon-white-floral-garland-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Garlands & Mallas'),
  p('maroon-pink-bridal-bouquet-jpeg', 'Maroon & Pink Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Blush', 'Handheld rose bouquet', '/bloom-pearls/products/maroon-pink-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('navy-white-floral-wrist-accessories-jpeg', 'Navy & White Floral Wrist Accessories', 'Artificial Floral Jewellery', 'bracelet', 'Plum', 'Several matching pieces; exact product type to confirm', '/bloom-pearls/products/navy-white-floral-wrist-accessories.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('red-floral-garland-jpeg', 'Red Floral Garland', 'Artificial Floral Jewellery', 'garland', 'Red', 'Red floral garland', '/bloom-pearls/products/red-floral-garland.jpeg', 'Artificial Floral Jewellery', 'Artificial Garlands & Mallas'),
  p('maroon-white-floral-garland-jpeg', 'Maroon & White Floral Garland', 'Artificial Floral Jewellery', 'garland', 'Plum', 'Long floral garland', '/bloom-pearls/products/maroon-white-floral-garland.jpeg', 'Artificial Floral Jewellery', 'Artificial Garlands & Mallas'),
  p('maroon-floral-garland-bundle-closeup-jpeg', 'Maroon Floral Garland Bundle – Close-up', 'Artificial Floral Jewellery', 'garland', 'Plum', 'Similar to image 22', '/bloom-pearls/products/maroon-floral-garland-bundle-closeup.jpeg', 'Artificial Floral Jewellery', 'Artificial Garlands & Mallas'),
  p('pink-floral-hair-accessories-model-jpeg', 'Pink Floral Hair Accessories', 'Artificial Floral Jewellery', 'hair-accessory', 'Blush', 'Hair accessories shown on a model', '/bloom-pearls/products/pink-floral-hair-accessories-model.jpeg', 'Artificial Floral Jewellery', 'Artificial Hair Accessories'),
  p('pink-rose-hair-accessories-back-view-jpeg', 'Pink Rose Hair Accessories – Back View', 'Artificial Floral Jewellery', 'hair-accessory', 'Blush', 'Hair strands with floral ornaments', '/bloom-pearls/products/pink-rose-hair-accessories-back-view.jpeg', 'Artificial Floral Jewellery', 'Artificial Hair Accessories'),
  p('maroon-rose-round-bouquet-jpeg', 'Maroon Rose Round Bouquet', 'Wedding Essentials', 'bouquet', 'Plum', 'Round rose bouquet with hanging strands', '/bloom-pearls/products/maroon-rose-round-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('maroon-rose-bouquet-pearl-handle-jpeg', 'Maroon Rose Bouquet with Pearl Handle', 'Wedding Essentials', 'bouquet', 'Plum', 'Round bouquet with pearl strands', '/bloom-pearls/products/maroon-rose-bouquet-pearl-handle.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('maroon-rose-bouquet-closeup-jpeg', 'Maroon Rose Bouquet – Close-up', 'Wedding Essentials', 'bouquet', 'Plum', 'Close-up of round bouquet', '/bloom-pearls/products/maroon-rose-bouquet-closeup.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('purple-floral-jewellery-set-jpeg', 'Purple Floral Jewellery Set', 'Artificial Floral Jewellery', 'set', 'Mauve', 'Matching floral jewellery pieces', '/bloom-pearls/products/purple-floral-jewellery-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('maroon-rose-bouquet-gold-hanging-jpeg', 'Maroon Rose Bouquet with Gold Hanging Detail', 'Wedding Essentials', 'bouquet', 'Plum', 'Handheld bouquet with hanging strands', '/bloom-pearls/products/maroon-rose-bouquet-gold-hanging.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('pink-floral-jewellery-display-jpeg', 'Pink Floral Jewellery Display', 'Artificial Floral Jewellery', 'set', 'Blush', 'Matching pink floral pieces', '/bloom-pearls/products/pink-floral-jewellery-display.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('yellow-maroon-floral-jewellery-set-alt-jpeg', 'Yellow & Maroon Floral Jewellery Set – Alternate', 'Artificial Floral Jewellery', 'set', 'Plum', 'Similar to image 14', '/bloom-pearls/products/yellow-maroon-floral-jewellery-set-alt.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('purple-rose-handheld-bouquet-jpeg', 'Purple Rose Handheld Bouquet', 'Wedding Essentials', 'bouquet', 'Mauve', 'Handheld bouquet with ribbon', '/bloom-pearls/products/purple-rose-handheld-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('pink-yellow-floral-jewellery-set-jpeg', 'Pink & Yellow Floral Jewellery Set', 'Artificial Floral Jewellery', 'set', 'Blush', 'Coordinated necklace and accessories', '/bloom-pearls/products/pink-yellow-floral-jewellery-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('maroon-floral-wrist-jewellery-jpeg', 'Maroon Floral Wrist Jewellery', 'Artificial Floral Jewellery', 'bracelet', 'Plum', 'Floral wrist adornment; exact type to confirm', '/bloom-pearls/products/maroon-floral-wrist-jewellery.jpeg', 'Artificial Floral Jewellery', 'Artificial Earrings & Tikka'),
  p('pink-white-floral-garland-set-jpeg', 'Pink & White Floral Garland Set', 'Artificial Floral Jewellery', 'garland', 'Blush', 'Several hanging floral strands', '/bloom-pearls/products/pink-white-floral-garland-set.jpeg', 'Artificial Floral Jewellery', 'Artificial Garlands & Mallas'),
  p('pink-floral-long-hanging-garland-jpeg', 'Pink Floral Long Hanging Garland', 'Artificial Floral Jewellery', 'garland', 'Blush', 'Single long hanging floral strand', '/bloom-pearls/products/pink-floral-long-hanging-garland.jpeg', 'Artificial Floral Jewellery', 'Artificial Garlands & Mallas'),
  p('maroon-floral-wedding-decor-display-jpeg', 'Maroon Floral Wedding Decor Display', 'Wedding Essentials', 'set', 'Plum', 'Decorative display; exact item type to confirm', '/bloom-pearls/products/maroon-floral-wedding-decor-display.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('dusty-pink-rose-bow-decor-jpeg', 'Dusty Pink Rose Bow Decoration', 'Wedding Essentials', 'set', 'Blush', 'Pink rose bow-style decoration', '/bloom-pearls/products/dusty-pink-rose-bow-decor.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('white-rose-bridal-bouquet-jpeg', 'White Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Ivory', 'White rose bouquet with ribbon', '/bloom-pearls/products/white-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('white-maroon-bridal-bouquet-jpeg', 'White & Maroon Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Plum', 'White and maroon rose bouquet', '/bloom-pearls/products/white-maroon-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('champagne-rose-bridal-bouquet-jpeg', 'Champagne Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Ivory', 'Champagne and cream rose bouquet', '/bloom-pearls/products/champagne-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('cream-brown-rose-bridal-bouquet-jpeg', 'Cream & Brown Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Ivory', 'Cream and brown rose bouquet', '/bloom-pearls/products/cream-brown-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('maroon-rose-bridal-bouquet-jpeg', 'Maroon Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Plum', 'Round maroon rose bouquet', '/bloom-pearls/products/maroon-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('red-rose-bridal-bouquet-jpeg', 'Red Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Red', 'Red rose bouquet with handle', '/bloom-pearls/products/red-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('champagne-rose-bouquet-alt-jpeg', 'Champagne Rose Bouquet – Alternate', 'Wedding Essentials', 'bouquet', 'Ivory', 'Similar champagne/cream bouquet', '/bloom-pearls/products/champagne-rose-bouquet-alt.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('pink-rose-bridal-bouquet-jpeg', 'Pink Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Blush', 'Pink rose bouquet', '/bloom-pearls/products/pink-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('white-rose-bouquet-closeup-jpeg', 'White Rose Bouquet – Close-up', 'Wedding Essentials', 'bouquet', 'Ivory', 'White rose bouquet', '/bloom-pearls/products/white-rose-bouquet-closeup.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('white-green-rose-bouquet-jpeg', 'White & Green Rose Bouquet', 'Wedding Essentials', 'bouquet', 'Mauve', 'White and green rose bouquet', '/bloom-pearls/products/white-green-rose-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('dusty-pink-rose-bridal-bouquet-jpeg', 'Dusty Pink Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Blush', 'Pink rose bouquet with ribbon', '/bloom-pearls/products/dusty-pink-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('red-rose-bouquet-red-handle-jpeg', 'Red Rose Bouquet with Red Handle', 'Wedding Essentials', 'bouquet', 'Red', 'Red rose bouquet', '/bloom-pearls/products/red-rose-bouquet-red-handle.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('dusty-pink-rose-bouquet-alt-jpeg', 'Dusty Pink Rose Bouquet – Alternate', 'Wedding Essentials', 'bouquet', 'Blush', 'Similar dusty pink bouquet', '/bloom-pearls/products/dusty-pink-rose-bouquet-alt.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('dark-green-rose-bridal-bouquet-jpeg', 'Dark Green Rose Bridal Bouquet', 'Wedding Essentials', 'bouquet', 'Mauve', 'Dark green rose bouquet', '/bloom-pearls/products/dark-green-rose-bridal-bouquet.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes'),
  p('maroon-rose-bouquet-white-handle-jpeg', 'Maroon Rose Bouquet with White Handle', 'Wedding Essentials', 'bouquet', 'Plum', 'Maroon rose bouquet', '/bloom-pearls/products/maroon-rose-bouquet-white-handle.jpeg', 'Wedding Essentials', 'Wedding Favor & Bid Boxes')
];

export const faqs = [
  ['How do I place an order?',
    'Add pieces to your cart or use the custom form, then send the prepared message on WhatsApp. We confirm price, timing and delivery there.'],
  ['Can I choose colours?',
    'Yes. Pick a colour on any product, or describe your palette in a custom request.'],
  ['How do I pay?',
    'No payment is taken on this website. Payment is arranged directly after your order is confirmed.'],
  ['How long does an order take?',
    'It depends on the design and date. Share your occasion date and we will confirm before you commit.']
];