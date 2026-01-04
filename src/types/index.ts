export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'beverage' | 'dessert' | 'snack' | 'bakery';
  image: string;
  tags: ('veg' | 'non-veg' | 'vegan' | 'sugar-free' | 'bestseller')[];
  available: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
  price?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
