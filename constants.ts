
import { Product, SizeStock } from './types';

export const CATEGORIES = [
  'جميع المنتجات',
  'أطقم جينز (Denim Suits)',
  'أطقم رسمية وتخرج',
  'أطقم عملية ويومية',
  'بلاطين',
  'بلاطين جينز',
  'بلاطين قماش',
  'بلايز وهودي',
  'بليزرات - Blazer Jacket',
  'ترانشكوت',
  'تنانير',
  'جاكيتات',
  'جاكيتات جلد',
  'جاكيتات جوخ',
  'جاكيتات جينز',
  'جاكيتات صوف',
  'سكارفات',
  'شنط وإكسسوارات',
  'فساتين',
  'قطع بيسك',
  'قمصان',
  'كيمونو - Kimono'
];

export const JORDAN_CITIES = [
  { name: 'عمان', deliveryFee: 3 },
  { name: 'الزرقاء', deliveryFee: 3 },
  { name: 'إربد', deliveryFee: 3 },
  { name: 'العقبة', deliveryFee: 3 },
  { name: 'المفرق', deliveryFee: 3 },
  { name: 'جرش', deliveryFee: 3 },
  { name: 'عجلون', deliveryFee: 3 },
  { name: 'مادبا', deliveryFee: 3 },
  { name: 'البلقاء', deliveryFee: 3 },
  { name: 'الكرك', deliveryFee: 3 },
  { name: 'الطفيلة', deliveryFee: 3 },
  { name: 'معان', deliveryFee: 3 }
];

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'talia-1',
    name: 'جاكيت شاموا تركي مبطن فرو ملكي',
    description: 'قطعة فاخرة من التشكيلة الشتوية الجديدة. شاموا تركي أصلي مبطن بالفرو الناعم، تصميم يجمع بين الدفء والأناقة العالية.',
    price: 45,
    oldPrice: 65,
    categories: ['جاكيتات', 'جاكيتات جلد'],
    tags: ['جلد', 'مبطن', 'تركي', 'اسود', 'شتوي', 'ترند'],
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800'],
    sizes: [
      { size: '38', quantity: 5 },
      { size: '40', quantity: 8 },
      { size: '42', quantity: 3 }
    ],
    isNew: true,
    rating: 4.8
  },
  {
    id: 'talia-2',
    name: 'فستان تريكو بوهيمي مع سكارف حرير',
    description: 'فستان تريكو ناعم جداً بتصميم تركي عصري، يأتي مع سكارف حريري متصل يضفي لمسة من الرقي.',
    price: 35,
    categories: ['فساتين'],
    tags: ['فستان', 'تريكو', 'شتوي', 'بني', 'ترند'],
    images: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800'],
    sizes: [
      { size: 'one size', quantity: 120 }
    ],
    isBestSeller: true,
    rating: 5
  },
  {
    id: 'talia-3',
    name: 'طقم بليزر رسمي - موديل فيكتوريا',
    description: 'بليزر بقصة مخصرة وجيوب كلاسيكية، بطانة داخلية كاملة. يعكس الفخامة التركية.',
    price: 40,
    oldPrice: 58,
    categories: ['أطقم رسمية وتخرج', 'بليزرات - Blazer Jacket'],
    tags: ['بليزرات', 'تركي', 'رسمي', 'مبطن'],
    images: ['https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=800'],
    sizes: [
      { size: '38', quantity: 32 },
      { size: '40', quantity: 32 }
    ],
    rating: 4.7,
    isBestSeller: true
  },
  {
    id: 'talia-4',
    name: 'بنطلون جينز تركي - واسع الأرجل',
    description: 'بنطلون جينز تركي أصلي، خامة عالية الجودة وتصميم مريح جداً.',
    price: 25,
    oldPrice: 35,
    categories: ['بلاطين جينز'],
    tags: ['بنطلون', 'جينز', 'تركي', 'ترند'],
    images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800'],
    sizes: [
      { size: '36', quantity: 25 },
      { size: '38', quantity: 32 }
    ],
    rating: 4.5
  },
  {
    id: 'talia-5',
    name: 'بلوزة مع سكارف متصل - كاكي',
    description: 'بلوزة عملية ومريحة بلون كاكي جذاب، تتميز بتصميم السكارف المتصل العصري.',
    price: 28,
    categories: ['بلايز وهودي'],
    tags: ['بلوزة', 'شتوي', 'دافئ', 'كاكي', 'ترند'],
    images: ['https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?q=80&w=800'],
    sizes: [
      { size: 'S', quantity: 107 },
      { size: 'M', quantity: 108 }
    ],
    isNew: true,
    rating: 4.9
  }
];
