export interface Ingredient {
  id?: number;
  recipe_id?: number;
  name: string;
  quantity: string;
  unit: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  instructions: string;
  category: string;
  prep_time: string;
  image_url?: string;
  created_at: string;
  ingredients?: Ingredient[];
}

export interface Provider {
  id: string;
  name: string;
  contact_person: string;
  category: string;
  email: string;
  phone: string;
  address: string;
  created_at?: string;
}

export type View = 'dashboard' | 'recipes' | 'providers' | 'library';
