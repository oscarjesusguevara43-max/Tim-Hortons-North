
import { Facebook, Instagram, Phone } from "lucide-react";

export const MENU_ITEMS = {
  "Entradas": [
    {
      name: "Sopa de Cebolla Francesa",
      description: "Cebollas caramelizadas, caldo de res, crostini de baguette, queso gruyère gratinado.",
      price: "$12.00",
      tags: []
    },
    {
      name: "Tartar de Salmón Ártico",
      description: "Salmón fresco, aguacate, alcaparras, limón, eneldo, servido con chips de plátano.",
      price: "$16.00",
      tags: ["gluten-free"]
    },
    {
      name: "Champiñones Rellenos",
      description: "Champiñones cremini rellenos de espinacas, queso crema y nueces.",
      price: "$14.00",
      tags: ["vegetarian"]
    }
  ],
  "Platos Fuertes": [
    {
      name: "Filete Mignon al Vino Tinto",
      description: "Corte de res premium, reducción de vino tinto, puré de papa trufado, espárragos.",
      price: "$45.00",
      tags: ["gluten-free"]
    },
    {
      name: "Trucha del Norte",
      description: "Trucha fresca a la parrilla, mantequilla de limón y hierbas, arroz salvaje.",
      price: "$32.00",
      tags: ["gluten-free"]
    },
    {
      name: "Risotto de Hongos Silvestres",
      description: "Arroz arborio, mezcla de hongos del bosque, queso parmesano, aceite de trufa.",
      price: "$28.00",
      tags: ["vegetarian"]
    }
  ],
  "Postres": [
    {
      name: "Tarta de Maple y Nueces",
      description: "Nuestra especialidad. Jarabe de maple puro, nueces pecanas, base de masa quebrada.",
      price: "$10.00",
      tags: ["vegetarian"]
    },
    {
      name: "Mousse de Chocolate Oscuro",
      description: "Chocolate belga 70%, crema batida, frambuesas frescas.",
      price: "$12.00",
      tags: ["gluten-free", "vegetarian"]
    }
  ],
  "Bebidas": [
    {
      name: "Café de la Casa",
      description: "Nuestra mezcla exclusiva de granos arábica, tostado medio.",
      price: "$4.00",
      tags: []
    },
    {
      name: "Double Double",
      description: "El clásico canadiense, dos cremas, dos azúcares.",
      price: "$3.50",
      tags: []
    },
    {
      name: "Iced Capp",
      description: "Nuestra famosa bebida de café helado mezclado.",
      price: "$5.00",
      tags: []
    }
  ]
};

export const REVIEWS = [
  {
    name: "Sarah Thompson",
    rating: 5,
    text: "Una experiencia culinaria inolvidable en el corazón del norte. El ambiente es acogedor y la comida es simplemente exquisita.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Michael Chen",
    rating: 5,
    text: "El mejor lugar en Pond Inlet. El servicio es impecable y los sabores son auténticos. Recomiendo totalmente el filete.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Emily Davis",
    rating: 4,
    text: "Un refugio cálido y elegante. Perfecto para una cena romántica o una celebración especial.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

export const SOCIAL_LINKS = [
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "WhatsApp", icon: Phone, href: "#" } // Using Phone as proxy for WhatsApp if specific icon unavailable, but Lucide usually has generic phone
];
