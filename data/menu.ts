import { MenuCategory, MenuItem, MenuSection } from "@/types/menu";

export const specials: MenuItem[] = [
  {
    name: "Moqueca de camarão VG",
    desc: "Camarões salteados no azeite de dendê, leite de coco fresco, pimentões, coentro e farofa de castanha.",
    price: "R$ 89",
    isNew: true,
  },
  {
    name: "Caldeirada Portal",
    desc: "Lula, polvo, marisco, peixe do dia e camarão em caldo de coco e verduras, acompanha arroz branco e farofa dourada.",
    price: "R$ 96",
  },
  {
    name: "Arrumadinho de carne de sol",
    desc: "Feijão-de-corda, vinagrete, farofa na manteiga de garrafa, queijo coalho tostado e carne de sol fatiada.",
    price: "R$ 42",
  },
];

export const menuSections: MenuSection[] = [
  {
    title: "Moquecas & Ensopados",
    note: "Preparadas na hora, com leite de coco fresco e dendê equilibrado.",
    accent: "from-sky-200/70 via-white/60 to-cyan-100/80",
    icon: "\u{1F41F}",
    category: "pratos",
    items: [
      {
        name: "Moqueca de peixe com banana-da-terra",
        desc: "Postas de robalo ou badejo, pimentões, tomate, coentro e arroz de coco.",
        price: "R$ 82",
      },
      {
        name: "Bobó de camarão cremoso",
        desc: "Purê de mandioca com leite de coco, camarões puxados na chapa e farofa de dendê.",
        price: "R$ 74",
      },
      {
        name: "Ensopado de polvo",
        desc: "Polvo macio em caldo de tomate e vinho branco, batata rústica e coentro.",
        price: "R$ 69",
      },
      {
        name: "Moqueca veg de palmito pupunha",
        desc: "Pupunha em lascas, pimentões, tomate e coentro em leite de coco e dendê leve.",
        price: "R$ 62",
        isVegetarian: true,
      },
    ],
  },
  {
    title: "Petiscos & Praia",
    note: "Para dividir na mesa de areia.",
    accent: "from-orange-100/60 via-white to-amber-50/70",
    icon: "\u{1F364}",
    category: "petiscos",
    items: [
      {
        name: "Bolinho de peixe com limão siciliano",
        desc: "8 unidades, molho de pimenta da casa.",
        price: "R$ 34",
        isSpicy: true,
      },
      {
        name: "Casquinha de siri gratinada",
        desc: "Siri temperado no leite de coco, farofa de dendê e queijo crocante.",
        price: "R$ 29",
      },
      {
        name: "Isca de peixe crocante",
        desc: "Peixe do dia empanado na farinha de tapioca, aioli de coentro e limão.",
        price: "R$ 52",
      },
      {
        name: "Camarão empanado com molho de maracujá",
        desc: "Porção com 12 unidades, acompanha gomos de limão.",
        price: "R$ 64",
      },
      {
        name: "Pastel da maré",
        desc: "Recheio de camarão ou carne de sol com queijo coalho (6 un.).",
        price: "R$ 36",
      },
    ],
  },
  {
    title: "Caldos & Confortos",
    note: "Receitas quentes para depois do mergulho.",
    accent: "from-cyan-100/70 via-white to-sky-50/70",
    icon: "\u{1F963}",
    category: "caldos",
    items: [
      {
        name: "Caldo de sururu",
        desc: "Coentro, leite de coco, um fio de dendê e pimenta de cheiro.",
        price: "R$ 24",
        isSpicy: true,
      },
      {
        name: "Caldo de polvo",
        desc: "Polvo macio, batata-doce, alho-poró e crocante de farofa.",
        price: "R$ 28",
      },
      {
        name: "Caldo de peixe do dia",
        desc: "Caldo claro, coentro fresco, leve picância.",
        price: "R$ 22",
      },
      {
        name: "Ensopado de camarão ao coco",
        desc: "Camarões médios, tomate, pimentão, coentro e arroz branco.",
        price: "R$ 48",
      },
    ],
  },
  {
    title: "Escondidinhos & Forninho",
    note: "Purê cremoso gratinado até dourar.",
    accent: "from-amber-100/60 via-white to-orange-50/70",
    icon: "\u{1F954}",
    category: "pratos",
    items: [
      {
        name: "Escondidinho de carne de sol",
        desc: "Purê de aipim, queijo coalho e cebola roxa na manteiga de garrafa.",
        price: "R$ 46",
      },
      {
        name: "Escondidinho de camarão",
        desc: "Camarão refogado, catupiry, purê de mandioca e crosta de farofa.",
        price: "R$ 54",
      },
      {
        name: "Escondidinho de arraia defumada",
        desc: "Purê de batata-baroa, pimenta de cheiro e azeite de coentro.",
        price: "R$ 49",
      },
    ],
  },
  {
    title: "Drinks de Praia",
    note: "Autorais e clássicos gelados.",
    accent: "from-sky-100/60 via-white to-cyan-50/70",
    icon: "\u{1F379}",
    category: "bebidas",
    items: [
      {
        name: "Caipirinha de caju e limão cravo",
        desc: "Cachaça baiana, rapadura derretida e gelo picado.",
        price: "R$ 28",
        isNew: true,
      },
      {
        name: "Gin tônica tropical",
        desc: "Gin, tônica, hibisco, laranja bahia e zeste de limão.",
        price: "R$ 33",
      },
      {
        name: "Clericot de espumante",
        desc: "Jarra com espumante brut, maracujá, abacaxi e uva.",
        price: "R$ 69 (jarra)",
      },
      {
        name: "Aperol do Farol",
        desc: "Aperol, espumante, laranja bahia e bitter.",
        price: "R$ 31",
      },
      {
        name: "Cozumel baiano",
        desc: "Cerveja trincando, limão, flor de sal e borda de pimenta.",
        price: "R$ 24",
      },
      {
        name: "Coco tônica",
        desc: "Gin, água de coco, tônica zero, hortelã e lima-da-pérsia.",
        price: "R$ 34",
      },
    ],
  },
  {
    title: "Cervejas & Geladas",
    note: "Servidas sempre no gelo, opção de balde.",
    accent: "from-cyan-100/60 via-white to-sky-50/70",
    icon: "\u{1F37B}",
    category: "bebidas",
    items: [
      {
        name: "Heineken 600 ml",
        desc: "No balde ou individual.",
        price: "R$ 18",
      },
      {
        name: "Stella Artois 600 ml",
        desc: "Serviço com copo gelado.",
        price: "R$ 17",
      },
      {
        name: "Brahma Duplo Malte 600 ml",
        desc: "Pilsen cremosa.",
        price: "R$ 16",
      },
      {
        name: "Corona long neck",
        desc: "Limão siciliano à parte.",
        price: "R$ 14",
      },
      {
        name: "Balde 5 long necks Heineken",
        desc: "5 unidades na piscina de gelo.",
        price: "R$ 65",
      },
      {
        name: "Balde 5 Budweiser",
        desc: "Long neck gelada no gelo.",
        price: "R$ 55",
      },
    ],
  },
  {
    title: "Sem Álcool & Refrescos",
    note: "Para hidratar sob o sol de Salvador.",
    accent: "from-emerald-100/60 via-white to-cyan-50/70",
    icon: "\u{1F9CA}",
    category: "bebidas",
    items: [
      {
        name: "Água de coco gelada",
        desc: "Direto no coco verde.",
        price: "R$ 10",
      },
      {
        name: "Mate da casa com limão",
        desc: "Servido gelado, leve toque de hortelã.",
        price: "R$ 12",
      },
      {
        name: "Sucos tropicais",
        desc: "Caju, graviola, abacaxi com hortelã ou manga.",
        price: "R$ 14",
      },
      {
        name: "Refrigerantes & tônicas",
        desc: "Lata 350 ml.",
        price: "R$ 8",
      },
      {
        name: "Limonada de gengibre",
        desc: "Refresco com melado de cana e muito gelo.",
        price: "R$ 15",
      },
    ],
  },
  {
    title: "Doces & Finalização",
    note: "Para fechar com doçura de praia.",
    accent: "from-amber-100/60 via-white to-orange-50/70",
    icon: "\u{1F368}",
    category: "sobremesas",
    items: [
      {
        name: "Cocada cremosa quente",
        desc: "Coco queimado, leite condensado e toque de canela.",
        price: "R$ 18",
      },
      {
        name: "Pudim de leite de coco",
        desc: "Calda de açúcar dourada e flor de sal.",
        price: "R$ 16",
      },
      {
        name: "Brownie com sorvete de tapioca",
        desc: "Calda de chocolate e castanha de caju.",
        price: "R$ 22",
      },
      {
        name: "Sorbet de manga com pimenta rosa",
        desc: "Refrescante e levemente picante.",
        price: "R$ 19",
        isSpicy: true,
      },
    ],
  },
];

export const categories: MenuCategory[] = [
  { id: "todos", label: "Todos", icon: "\u2B50" },
  { id: "pratos", label: "Pratos", icon: "\u{1F37D}\uFE0F" },
  { id: "petiscos", label: "Petiscos", icon: "\u{1F364}" },
  { id: "caldos", label: "Caldos", icon: "\u{1F963}" },
  { id: "bebidas", label: "Bebidas", icon: "\u{1F379}" },
  { id: "sobremesas", label: "Sobremesas", icon: "\u{1F368}" },
];
