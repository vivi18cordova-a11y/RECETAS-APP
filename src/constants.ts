import { Recipe, Provider } from './types';

export const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Pasta Carbonara',
    description: 'Clásica pasta italiana con huevo, queso y panceta.',
    ingredients: [
      { name: 'Espagueti', quantity: '400', unit: 'g' },
      { name: 'Panceta', quantity: '150', unit: 'g' },
      { name: 'Huevos', quantity: '3', unit: 'uds' },
      { name: 'Queso Pecorino', quantity: '50', unit: 'g' }
    ],
    instructions: 'Cocer la pasta. Saltear la panceta. Mezclar huevos y queso. Combinar todo.',
    category: 'Italiana',
    prep_time: '20 min',
    image_url: 'https://picsum.photos/seed/pasta/400/300',
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: '2',
    title: 'Tacos de Alpastor',
    description: 'Tacos tradicionales mexicanos con carne de cerdo marinada.',
    ingredients: [
      { name: 'Carne de cerdo', quantity: '500', unit: 'g' },
      { name: 'Piña', quantity: '100', unit: 'g' },
      { name: 'Tortillas', quantity: '10', unit: 'uds' },
      { name: 'Cilantro', quantity: '1', unit: 'manojo' }
    ],
    instructions: 'Marinar la carne. Cocinar al trompo o sartén. Servir con piña y cilantro.',
    category: 'Mexicana',
    prep_time: '45 min',
    image_url: 'https://picsum.photos/seed/tacos/400/300',
    created_at: new Date(Date.now() - 172800000).toISOString()
  }
];

export const MOCK_PROVIDERS: Provider[] = [
  {
    id: '1',
    name: 'Distribuidora Central',
    contact_person: 'Juan Pérez',
    category: 'Vegetales',
    email: 'ventas@central.com',
    phone: '555-0123',
    address: 'Calle Principal 123'
  },
  {
    id: '2',
    name: 'Carnes Premium',
    contact_person: 'Maria García',
    category: 'Cárnicos',
    email: 'pedidos@premium.com',
    phone: '555-0456',
    address: 'Av. Industrial 456'
  }
];
