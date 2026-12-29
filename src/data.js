import oversizedImg from './assets/29ecfcf1-9f70-05fe-2972-a5b7046e9985.jpeg'
import regularImg from './assets/IMG_4607.jpeg';
import raglanImg from './assets/DFD02018-C6DD-49EA-BA03-C8FBC85337CB.png'
  export const BRAND = {
  whatsapp: '94711822817',
  email: 'vibeinkclothing@gmail.com',
  instagram: '',
  facebook: '',
  tiktok: '',
  instagramPosts: [],
}
const BLACK = { name: 'Black', hex: '#111111' }, WHITE = { name: 'White', hex: '#f5f5f5' }
const SIZES = ['S', 'M', 'L', 'XL']
const item = (id, name, category, price, colors) =>
  ({ id, name, category, price, colors, sizes: SIZES, images: [] })
export const PRODUCTS = [
  item('regular-tee', 'Regular T-Shirt', 'Unisex', 1500, [BLACK, WHITE]),
  item('oversized-tee', 'Oversized T-Shirt', 'Unisex', 1600, [BLACK, WHITE]),
  item('raglan-tee', 'Raglan T-Shirt', 'Unisex', 3590, [BLACK, WHITE]),
  item('two-tone-tee', 'Two Tone T-Shirt', 'Unisex', 3590, [BLACK, WHITE]),
  item('crop-regular', 'Crop Top', 'Girls Crop Top', 2490, [BLACK, WHITE]),
  item('crop-raglan', 'Raglan Crop Top', 'Girls Crop Top', 2590, [BLACK, WHITE]),
  item('crop-two-tone', 'Two Tone Crop Top', 'Girls Crop Top', 2590, [BLACK, WHITE]),
]
PRODUCTS[0].images = [regularImg];
PRODUCTS[1].images = [oversizedImg]
PRODUCTS[2].images = [raglanImg];
PRODUCTS[2].price = 1600;
export const lkr = n => 'LKR ' + n.toLocaleString('en-LK')
export const waLink = text => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`
