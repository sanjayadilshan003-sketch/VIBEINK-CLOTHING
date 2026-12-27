// EDIT THIS FILE: brand details and products. Prices below are SAMPLES.
export const BRAND = {
  whatsapp: '94711822817',   // configured with Sri Lanka country code
  email: '',
  instagram: '',  // handle without @
  facebook: '',   // full URL
  tiktok: '',     // full URL
  instagramPosts: [], // post URLs like https://www.instagram.com/p/CODE/
}
const BLACK = { name: 'Black', hex: '#111111' }, WHITE = { name: 'White', hex: '#f5f5f5' }, LIME = { name: 'Lime', hex: '#c6ff00' }
const TOPS = ['S', 'M', 'L', 'XL', 'XXL']
const item = (id, name, category, price, colors, sizes = TOPS) =>
  ({ id, name, category, price, colors, sizes, images: [] }) // images: ['/products/file.jpg'] (put files in /public/products)
export const PRODUCTS = [
  item('signature-tee', 'Signature Oversized Tee', 'T-Shirts', 3490, [BLACK, WHITE]),
  item('drip-tee', 'Ink Drip Graphic Tee', 'T-Shirts', 3790, [WHITE, BLACK]),
  item('core-hoodie', 'Core Heavyweight Hoodie', 'Hoodies', 7990, [BLACK, LIME]),
  item('zip-hoodie', 'Night Shift Zip Hoodie', 'Hoodies', 8490, [BLACK]),
  item('cargo', 'Utility Cargo Pants', 'Bottoms', 6990, [BLACK], ['28', '30', '32', '34', '36']),
  item('shorts', 'Street Mesh Shorts', 'Bottoms', 3290, [BLACK, WHITE]),
  item('cap', 'VI Stitch Cap', 'Accessories', 2290, [BLACK, LIME], ['Free size']),
  item('tote', 'Everyday Ink Tote', 'Accessories', 1890, [WHITE, BLACK], ['One size']),
]
export const lkr = n => 'LKR ' + n.toLocaleString('en-LK')
export const waLink = text => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`
