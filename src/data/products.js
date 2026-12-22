import lemonCoconutCake from '../assets/optimized/lemon-coconut.jpg';
import babyShowerCake from '../assets/optimized/baby-shower.jpg';
import blackForestCake from '../assets/optimized/black-forest.jpg';
import carrotCake from '../assets/optimized/carrot.jpg';
import chocolateCake from '../assets/optimized/chocolate.jpg';
import chocolateWalnutCake from '../assets/optimized/chocolate-walnut.jpg';
import gulabJamunCake from '../assets/optimized/gulab-jamun.jpg';
import lemonCake from '../assets/optimized/lemon.jpg';
import mangoCheeseCake from '../assets/optimized/mango.jpg';
import pineappleCake from '../assets/optimized/pineapple.jpg';
import rasmalaiCake from '../assets/optimized/rasmalai.jpg';
import strawberryCake from '../assets/optimized/strawberry.jpg';

export const products = [
  {
    id: 'm1',
    slug: 'pineapple-cake',
    name: 'Pineapple Cake',
    description: 'A bright centerpiece for birthdays and get-togethers.',
    price: 52.99,
    image: pineappleCake,
  },
  {
    id: 'm2',
    slug: 'carrot-cake',
    name: 'Carrot Cake',
    description: 'A familiar classic for sharing around the table.',
    price: 48.5,
    image: carrotCake,
  },
  {
    id: 'm3',
    slug: 'rasmalai-cake',
    name: 'Rasmalai Cake',
    description: 'A celebration cake inspired by the much-loved dessert.',
    price: 62.99,
    image: rasmalaiCake,
  },
  {
    id: 'm4',
    slug: 'black-forest-cake',
    name: 'Black Forest Cake',
    description: 'A timeless choice for chocolate-cake fans.',
    price: 48.99,
    image: blackForestCake,
  },
  {
    id: 'm5',
    slug: 'mango-cake',
    name: 'Mango Cake',
    description: 'A sunny pick for a special occasion.',
    price: 58.99,
    image: mangoCheeseCake,
  },
  {
    id: 'm6',
    slug: 'strawberry-cake',
    name: 'Strawberry Cake',
    description: 'A berry-inspired favorite for your celebration.',
    price: 48.99,
    image: strawberryCake,
  },
  {
    id: 'm7',
    slug: 'baby-shower-cake',
    name: 'Baby Shower Cake',
    description: 'A themed cake for welcoming a little one.',
    price: 48.99,
    image: babyShowerCake,
  },
  {
    id: 'm8',
    slug: 'gulab-jamun-cake',
    name: 'Gulab Jamun Cake',
    description: 'A celebration cake inspired by a classic Indian sweet.',
    price: 48.99,
    image: gulabJamunCake,
  },
  {
    id: 'm9',
    slug: 'lemon-cake',
    name: 'Lemon Cake',
    description: 'A citrus-inspired choice for sharing.',
    price: 48.99,
    image: lemonCake,
  },
  {
    id: 'm10',
    slug: 'chocolate-cake',
    name: 'Chocolate Cake',
    description: 'A crowd-pleasing centerpiece for chocolate lovers.',
    price: 48.99,
    image: chocolateCake,
  },
  {
    id: 'm11',
    slug: 'lemon-coconut-cake',
    name: 'Lemon Coconut Cake',
    description: 'A bright, tropical-inspired cake for your table.',
    price: 68.99,
    image: lemonCoconutCake,
  },
  {
    id: 'm12',
    slug: 'muffins',
    name: 'Muffins',
    description: 'Chocolate walnut muffins for sharing.',
    price: 10.99,
    image: chocolateWalnutCake,
  },
];

export const getProductBySlug = (slug) =>
  products.find((product) => product.slug === slug);

export const formatPrice = (price) => `$${price.toFixed(2)}`;
