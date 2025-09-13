export interface Product {
    id: number;
    name: string;
    price: number;
    brand: string;
    image: string;
    isNew: boolean;
    itemsLeft: number;
    sizes: string[];
    colors: string[];
  }
  
  export interface CartItem {
    product: Product;
    quantity: number;
    selectedSize: string;
    selectedColor: string;
  }
  
  export interface Brand {
    name: string;
    count: number;
  }
  
  export type ViewMode = 'grid' | 'list';
  export type SortOption =
    | 'Popular'
    | 'Price: Low to High'
    | 'Price: High to Low'
    | 'Name: A to Z'
    | 'Name: Z to A'
    | 'Brand: A to Z'
    | 'Brand: Z to A'
    | 'Newest';
  