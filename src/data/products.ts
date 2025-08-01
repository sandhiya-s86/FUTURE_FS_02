import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 299.99,
    image: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    category: 'Electronics',
    stock: 15,
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 199.99,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Advanced fitness tracking with heart rate monitoring and GPS capabilities.',
    category: 'Electronics',
    stock: 8,
    rating: 4.6,
    reviews: 89
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    price: 29.99,
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Comfortable and sustainable organic cotton t-shirt in various colors.',
    category: 'Clothing',
    stock: 25,
    rating: 4.4,
    reviews: 156
  },
  {
    id: '4',
    name: 'Professional Camera Lens',
    price: 599.99,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'High-performance camera lens for professional photography.',
    category: 'Electronics',
    stock: 5,
    rating: 4.9,
    reviews: 67
  },
  {
    id: '5',
    name: 'Luxury Leather Handbag',
    price: 159.99,
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Elegant leather handbag crafted from premium materials.',
    category: 'Accessories',
    stock: 12,
    rating: 4.7,
    reviews: 203
  },
  {
    id: '6',
    name: 'Gaming Mechanical Keyboard',
    price: 129.99,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'RGB mechanical gaming keyboard with premium switches.',
    category: 'Electronics',
    stock: 18,
    rating: 4.5,
    reviews: 94
  },
  {
    id: '7',
    name: 'Designer Sunglasses',
    price: 89.99,
    image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Stylish designer sunglasses with UV protection.',
    category: 'Accessories',
    stock: 20,
    rating: 4.3,
    reviews: 78
  },
  {
    id: '8',
    name: 'Bluetooth Speaker',
    price: 79.99,
    image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Portable Bluetooth speaker with excellent sound quality.',
    category: 'Electronics',
    stock: 30,
    rating: 4.4,
    reviews: 145
  }
];

export const categories = [
  'All Categories',
  'Electronics',
  'Clothing',
  'Accessories'
];