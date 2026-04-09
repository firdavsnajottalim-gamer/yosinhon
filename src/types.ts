export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  year: number;
  image: string;
  specs: {
    engine: string;
    power: string;
    acceleration: string;
    topSpeed: string;
  };
  description: string;
  category: 'Luxury' | 'Sport' | 'SUV' | 'Electric';
}

export const CARS: Car[] = [
  {
    id: '1',
    name: 'Phantom VIII',
    brand: 'Rolls-Royce',
    price: 450000,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1631214524020-5e18410f5e2a?auto=format&fit=crop&q=80&w=1000',
    specs: {
      engine: '6.75L V12',
      power: '563 hp',
      acceleration: '5.1s',
      topSpeed: '250 km/h'
    },
    description: 'The ultimate expression of luxury and refinement. The Phantom VIII offers an unparalleled "magic carpet ride" experience.',
    category: 'Luxury'
  },
  {
    id: '2',
    name: 'SF90 Stradale',
    brand: 'Ferrari',
    price: 625000,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000',
    specs: {
      engine: '4.0L V8 Hybrid',
      power: '986 hp',
      acceleration: '2.5s',
      topSpeed: '340 km/h'
    },
    description: 'A masterpiece of Italian engineering, combining extreme performance with hybrid efficiency.',
    category: 'Sport'
  },
  {
    id: '3',
    name: 'Cullinan',
    brand: 'Rolls-Royce',
    price: 355000,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1631214524020-5e18410f5e2a?auto=format&fit=crop&q=80&w=1000', // Reusing for demo, ideally different
    specs: {
      engine: '6.75L V12',
      power: '563 hp',
      acceleration: '5.2s',
      topSpeed: '250 km/h'
    },
    description: 'The most versatile luxury SUV in the world. Effortless everywhere.',
    category: 'SUV'
  },
  {
    id: '4',
    name: 'Taycan Turbo S',
    brand: 'Porsche',
    price: 194000,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000',
    specs: {
      engine: 'Dual Electric Motors',
      power: '750 hp',
      acceleration: '2.6s',
      topSpeed: '260 km/h'
    },
    description: 'Pure electric performance. The Taycan Turbo S redefines what an electric car can be.',
    category: 'Electric'
  },
  {
    id: '5',
    name: '911 GT3 RS',
    brand: 'Porsche',
    price: 223000,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000',
    specs: {
      engine: '4.0L Flat-6',
      power: '518 hp',
      acceleration: '3.0s',
      topSpeed: '296 km/h'
    },
    description: 'Born on the track. The 911 GT3 RS is a precision instrument for the ultimate driving experience.',
    category: 'Sport'
  },
  {
    id: '6',
    name: 'Urus Performante',
    brand: 'Lamborghini',
    price: 260000,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=1000',
    specs: {
      engine: '4.0L V8 Twin-Turbo',
      power: '657 hp',
      acceleration: '3.3s',
      topSpeed: '306 km/h'
    },
    description: 'The soul of a super sports car and the functionality of an SUV.',
    category: 'SUV'
  }
];
