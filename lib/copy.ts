/**
 * All site copy in one place. Every user-facing string lives here so wording can
 * change without touching layout. Facts the owner has not supplied yet are marked
 * with square brackets and must be filled before launch.
 */
export const copy = {
  brand: 'SAMARTITI',
  home: {
    headline: 'Egyptian pieces, shipped from Cairo',
    subline: 'Statues, papyrus, jewellery and textiles, made in Egypt and sent worldwide.',
  },
  nav: ['All pieces', 'Statues', 'Papyrus', 'Jewellery', 'Home', 'Textiles', 'Contact'],
  shop: {
    title: 'All pieces',
    countLabel: (n: number) => `${n} pieces`,
    emptyCategory: 'No pieces in this category yet.',
    emptyShop: 'No pieces yet. New pieces are added regularly.',
    filterLabel: 'Browse by category',
    featuredTitle: 'Featured pieces',
    countLabelOne: (n: number) => `${n} piece`,
  },
  /** One short line per piece. No history, materials, size or care claims. */
  taglines: {
    'horus-statue': 'A gold falcon, standing on its decorated base.',
    'great-sphinx-model': 'The sphinx at rest, in warm sand tones.',
    'anubis-statue': 'Anubis in black and gold, seated on a plinth.',
    'classic-nefertiti-bust': 'Nefertiti in blue and gold, on a dark marble base.',
    'scarab-beetle-amulet': 'A scarab in deep blue and gold, on a velvet cushion.',
    'eye-of-horus-pendant': 'The eye of Horus on a fine gold chain.',
    'ancient-papyrus-manuscript': 'A painted papyrus scene, framed in gold.',
    'egyptian-papyrus-paper': 'A painted papyrus, rolled open on deep red cloth.',
    'cleopatra-bust': 'Cleopatra in gold and dark stone, looking ahead.',
    'pharaoh-statue': 'A pharaoh in gold, standing tall on a decorated base.',
    'ankh-necklace': 'The ankh on a light chain.',
    'brass-ankh-symbol': 'An ankh in warm brass, for a shelf or a desk.',
    'copper-scarab-sculpture': 'A scarab in warm copper, made to sit in the hand.',
    'lapis-lazuli-scarab': 'A scarab in deep blue stone.',
    'gold-plated-cartouche': 'A cartouche in gold, ready for a name.',
    'personalized-cartouche': 'A cartouche in gold, with your name in the hieroglyphs.',
    'pharaoh-gold-robe': "A long gold robe with a pharaoh's collar.",
    'cleopatra-dress': 'A pleated dress with gold trim, cut for evenings.',
    'egyptian-cotton-t-shirt': 'A soft cotton tee with a small gold mark.',
  } as Record<string, string>,
  product: {
    breadcrumb: 'Shop',
    priceSuffix: 'EGP',
    addToCart: 'Add to cart',
    belowButton: 'Ships from Cairo. Delivery time confirmed at checkout.',
    /** Accordion labels. A section renders only once it has real content. */
    accordionLabels: ['Details', 'Materials', 'Size', 'Care', 'Shipping'],
    taglineFallback: 'Made in Egypt, shipped from Cairo.',
  },
  cart: {
    empty: 'Your cart is empty.',
    checkout: 'Checkout',
    summaryLabel: 'Order summary',
    shippingLine: 'Shipping calculated at checkout.',
    paymentNote:
      'Card payment is not enabled yet. Your order is recorded and we will send a payment link by email.',
  },
  footer: {
    tagline: 'Egyptian pieces, made in Egypt. Shipped from Cairo.',
    shopColumn: 'Shop',
    helpColumn: 'Help',
    contactColumn: 'Contact',
    help: ['Contact', 'Shipping', 'Returns', 'Terms'],
    contact: ['samartety1@gmail.com', 'X @samartitieg', 'Cairo, Egypt'],
    copyright: '© 2026 SAMARTITI',
  },
} as const;
