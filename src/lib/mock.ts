import { Category } from "@/types";

export const mockTenant = {
  id: "demo",
  name: "La Esquina Café",
  slug: "demo",
};

export const mockCategories: Category[] = [
  {
    id: "cat-1",
    name: "Cafetería",
    position: 0,
    products: [
      {
        id: "p-1",
        name: "Cappuccino",
        description: "Espresso con leche vaporizada y espuma cremosa",
        price: 1800,
        imageUrl:
          "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
        available: true,
        categoryId: "cat-1",
      },
      {
        id: "p-2",
        name: "Latte",
        description: "Espresso suave con mucha leche caliente",
        price: 1900,
        imageUrl:
          "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&q=80",
        available: true,
        categoryId: "cat-1",
      },
      {
        id: "p-3",
        name: "Espresso doble",
        description: "Intenso y concentrado, para los que lo quieren fuerte",
        price: 1500,
        imageUrl:
          "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
        available: true,
        categoryId: "cat-1",
      },
      {
        id: "p-4",
        name: "Frappé de caramelo",
        description: "Café frío blendado con caramelo y crema",
        price: 2400,
        imageUrl:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
        available: false,
        categoryId: "cat-1",
      },
    ],
  },
  {
    id: "cat-2",
    name: "Sanguches",
    position: 1,
    products: [
      {
        id: "p-5",
        name: "Sanguche de jamón y queso",
        description: "Jamón cocido, queso cremoso, pan brioche tostado",
        price: 3200,
        imageUrl:
          "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80",
        available: true,
        categoryId: "cat-2",
      },
      {
        id: "p-6",
        name: "Club sanguche",
        description: "Triple de pollo, panceta, lechuga y tomate",
        price: 4100,
        imageUrl:
          "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=400&q=80",
        available: true,
        categoryId: "cat-2",
      },
    ],
  },
  {
    id: "cat-3",
    name: "Postres",
    position: 2,
    products: [
      {
        id: "p-7",
        name: "Brownie con helado",
        description: "Brownie tibio de chocolate con una bocha de vainilla",
        price: 2800,
        imageUrl:
          "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&q=80",
        available: true,
        categoryId: "cat-3",
      },
      {
        id: "p-8",
        name: "Cheesecake de frutos rojos",
        description:
          "Base de galleta, relleno cremoso y coulis de frutos rojos",
        price: 3000,
        imageUrl:
          "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80",
        available: true,
        categoryId: "cat-3",
      },
    ],
  },
];
