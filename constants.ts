import { Product } from './types';

export const PRODUCTS: Product[] = [
  
  {
    id: '1',
    name: 'Sony WH-1000XM5 Wireless',
    price: 6999.00,
    category: 'Audio',
    description: 'Industry-leading noise cancellation, exceptional sound quality, and crystal-clear hands-free calling.',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80',
    rating: 5,
    stock: 15,
    isNew: true
  },
  {
    id: 'audio-2',
    name: 'Bose QuietComfort 45',
    price: 5499.00,
    category: 'Audio',
    description: 'Iconic quiet, comfort, and sound. The perfect balance of quiet, comfort, and sound.',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    stock: 22
  },
  {
    id: 'audio-3',
    name: 'Marshall Stanmore III',
    price: 4999.00,
    category: 'Audio',
    description: 'Legendary sound, re-engineered for a wider stereo soundstage.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    stock: 8
  },
  {
    id: 'audio-4',
    name: 'Apple AirPods Max',
    price: 13999.00,
    category: 'Audio',
    description: 'A perfect balance of exhilarating high-fidelity audio and the effortless magic of AirPods.',
    image: 'https://images.unsplash.com/photo-1628202926206-c63a34b1618f?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    stock: 5,
    salePrice: 12999.00
  },

  
  
  {
    id: 'laptop-2',
    name: 'Dell XPS 15',
    price: 32999.00,
    category: 'Laptops',
    description: 'High-performance laptop with 4K OLED display and premium build quality.',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    stock: 12
  },
  {
    id: 'laptop-3',
    name: 'ASUS ROG Zephyrus G14',
    price: 28999.00,
    category: 'Laptops',
    description: 'The world\'s most powerful 14-inch gaming laptop. Dominate the competition.',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    stock: 7,
    salePrice: 26999.00
  },

  
  {
    id: '6',
    name: 'PlayStation 5 Console',
    price: 13999.00,
    category: 'Gaming',
    description: 'Experience lightning fast loading with an ultra-high speed SSD.',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=600&q=80',
    rating: 5,
    stock: 0
  },
 
  {
    id: 'gaming-4',
    name: 'DualSense Edge Controller',
    price: 4499.00,
    category: 'Gaming',
    description: 'Built with high performance and personalization in mind.',
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=600&q=80',
    rating: 4.5,
    stock: 15
  },

  
  {
    id: '3',
    name: 'Logitech MX Master 3S',
    price: 2499.00,
    category: 'Accessories',
    description: 'An icon remastered. Feel every moment of your workflow with even more precision.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80',
    rating: 4.5,
    stock: 42
  },
  

  
  {
    id: '4',
    name: 'Mac Monitor UltraWide 34"',
    price: 29999.00,
    category: 'Monitors',
    description: '49-inch curved gaming monitor with 240Hz refresh rate and 1ms response time.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    stock: 8,
    salePrice: 27999.00
  },
  {
    id: 'mon-2',
    name: 'LG UltraGear 27GN950',
    price: 14999.00,
    category: 'Monitors',
    description: 'World\'s first 4K Nano IPS 1ms (GtG) Gaming Monitor.',
    image: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    stock: 14
  },

  
  {
    id: '7',
    name: 'iPad Air 5',
    price: 11999.00,
    category: 'Tablets',
    description: 'Light. Bright. Full of might. Supercharged by the Apple M1 chip.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    stock: 12
  },
  {
    id: 'tab-2',
    name: 'Samsung Galaxy Tab S9',
    price: 18999.00,
    category: 'Tablets',
    description: 'Set a new standard for premium tablets with Dynamic AMOLED 2X screens.',
    image: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    stock: 6
  },

  
  {
    id: '8',
    name: 'Garmin Fenix 7',
    price: 15499.00,
    category: 'Wearables',
    description: 'Long-running solar powered multisport GPS watch with scratch-resistant Power Sapphire lens.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    stock: 7
  },
  {
    id: 'wear-2',
    name: 'Apple Watch Ultra 2',
    price: 18999.00,
    category: 'Wearables',
    description: 'The most rugged and capable Apple Watch. Designed for endurance, exploration, and adventure.',
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    stock: 11
  }
];

export const CATEGORIES = ['All', 'Audio', 'Laptops', 'Accessories', 'Monitors', 'Gaming', 'Tablets', 'Wearables'];

export const formatZAR = (price: number) => {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
  }).format(price);
};