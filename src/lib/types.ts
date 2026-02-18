export type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  ingredients: string[];
};

export type CartItem = Product & {
  quantity: number;
};
