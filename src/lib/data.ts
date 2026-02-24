export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  imageId: string;
  affiliateLink: string;
  description: string;
  specs: { [key: string]: string };
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  imageId: string;
};

export type Video = {
  id: string;
  title: string;
  embedUrl: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Fone de Ouvido Sem Fio Pro X",
    category: "tech",
    price: 349.9,
    oldPrice: 499.9,
    rating: 4.5,
    imageId: "product-1",
    affiliateLink: "https://example.com/affiliate/product1",
    description: "Experimente a liberdade do som com cancelamento de ruído ativo e bateria de longa duração. Perfeito para música, chamadas e jogos.",
    specs: { "Conectividade": "Bluetooth 5.2", "Bateria": "24 horas", "Cancelamento de Ruído": "Ativo, Híbrido" }
  },
  {
    id: "2",
    name: "Smartwatch FitMax 2",
    category: "tech",
    price: 599.0,
    rating: 4.8,
    imageId: "product-2",
    affiliateLink: "https://example.com/affiliate/product2",
    description: "Monitore sua saúde e atividades físicas com estilo. Tela AMOLED, GPS integrado e mais de 100 modos de esporte.",
    specs: { "Tela": "1.4' AMOLED", "GPS": "Integrado", "Resistência à Água": "5 ATM" }
  },
  {
    id: "3",
    name: "Teclado Mecânico Gamer K7",
    category: "tech",
    price: 450.0,
    oldPrice: 600.0,
    rating: 4.9,
    imageId: "product-3",
    affiliateLink: "https://example.com/affiliate/product3",
    description: "Performance e precisão para gamers. Switches mecânicos, iluminação RGB customizável e design robusto.",
    specs: { "Switches": "Mecânicos (Blue)", "Iluminação": "RGB por tecla", "Construção": "Alumínio" }
  },
  {
    id: "4",
    name: "SSD Externo Ultra Speed 1TB",
    category: "tech",
    price: 799.9,
    rating: 4.7,
    imageId: "product-4",
    affiliateLink: "https://example.com/affiliate/product4",
    description: "Leve seus arquivos com segurança e velocidade. Taxas de transferência de até 1050MB/s em um design compacto.",
    specs: { "Capacidade": "1TB", "Velocidade de Leitura": "Até 1050MB/s", "Interface": "USB-C 3.2" }
  },
  {
    id: "5",
    name: "Drone Explorer 4K",
    category: "tech",
    price: 2999.0,
    rating: 4.6,
    imageId: "product-5",
    affiliateLink: "https://example.com/affiliate/product5",
    description: "Capture imagens aéreas incríveis em 4K. Voo estável, modos de gravação inteligentes e alcance de até 10km.",
    specs: { "Resolução": "4K 30fps", "Tempo de Voo": "30 min", "Alcance": "10 km" }
  },
  {
    id: "6",
    name: "Headset VR Horizon V",
    category: "tech",
    price: 1899.0,
    oldPrice: 2200.0,
    rating: 4.4,
    imageId: "product-6",
    affiliateLink: "https://example.com/affiliate/product6",
    description: "Mergulhe em mundos virtuais com alta resolução e áudio espacial. Experiência imersiva para jogos e entretenimento.",
    specs: { "Resolução por Olho": "1832 x 1920", "Áudio": "3D Espacial Integrado", "Rastreamento": "6DOF" }
  },
  {
    id: "7",
    name: "Tênis Urban Runner",
    category: "fashion",
    price: 299.9,
    rating: 4.5,
    imageId: "product-7",
    affiliateLink: "https://example.com/affiliate/product7",
    description: "Conforto e estilo para o dia a dia. Material respirável e sola com amortecimento de alta tecnologia.",
    specs: { "Material": "Malha Sintética", "Sola": "EVA de alta densidade", "Uso": "Casual e Corrida Leve" }
  },
  {
    id: "8",
    name: "Mochila Tech Commuter",
    category: "fashion",
    price: 399.0,
    oldPrice: 550.0,
    rating: 4.9,
    imageId: "product-8",
    affiliateLink: "https://example.com/affiliate/product8",
    description: "Organização e proteção para seus gadgets. Compartimento para notebook de até 16', material à prova d'água e design ergonômico.",
    specs: { "Capacidade": "25L", "Compatibilidade": "Notebook até 16'", "Material": "Nylon Balístico" }
  },
  {
    id: "9",
    name: "Máquina de Espresso Barista",
    category: "home",
    price: 1299.0,
    rating: 4.8,
    imageId: "product-9",
    affiliateLink: "https://example.com/affiliate/product9",
    description: "O café perfeito na sua casa. Moedor integrado, controle de temperatura e vaporizador para lattes cremosos.",
    specs: { "Pressão": "15 Bar", "Moedor": "Integrado, cônico", "Capacidade de Água": "2L" }
  },
  {
    id: "10",
    name: "Garrafa de Água Inteligente",
    category: "health",
    price: 249.9,
    rating: 4.3,
    imageId: "product-10",
    affiliateLink: "https://example.com/affiliate/product10",
    description: "Nunca mais se esqueça de se hidratar. A garrafa brilha para te lembrar de beber água e monitora sua ingestão via app.",
    specs: { "Capacidade": "500ml", "Material": "Aço inoxidável", "Conectividade": "Bluetooth" }
  },
  {
    id: "11",
    name: "Tapete de Yoga Pro Grip",
    category: "health",
    price: 199.0,
    oldPrice: 250.0,
    rating: 4.7,
    imageId: "product-11",
    affiliateLink: "https://example.com/affiliate/product11",
    description: "Estabilidade e conforto para sua prática. Feito com material ecológico e antiderrapante, mesmo com suor.",
    specs: { "Material": "Borracha natural e PU", "Espessura": "5mm", "Dimensões": "180cm x 66cm" }
  },
  {
    id: "12",
    name: "Mouse Gamer Precision Z",
    category: "tech",
    price: 320.0,
    rating: 4.9,
    imageId: "product-12",
    affiliateLink: "https://example.com/affiliate/product12",
    description: "Sensor óptico de alta precisão, design ergonômico e botões programáveis para a vitória.",
    specs: { "DPI": "16.000", "Sensor": "Óptico", "Botões": "8 programáveis" }
  },
];

export const categories: Category[] = [
  { id: "1", name: "Tech", slug: "tech", imageId: "category-tech" },
  { id: "2", name: "Moda", slug: "fashion", imageId: "category-fashion" },
  { id: "3", name: "Casa", slug: "home", imageId: "category-home" },
  { id: "4", name: "Saúde", slug: "health", imageId: "category-health" },
];

export const videos: Video[] = [
  {
    id: "1",
    title: "Review Completo: Fone Pro X vale a pena?",
    embedUrl: "https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "2",
    title: "Unboxing e Primeiras Impressões do Smartwatch FitMax 2",
    embedUrl: "https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "3",
    title: "Top 5 Gadgets que você não sabia que precisava",
    embedUrl: "https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "4",
    title: "Como escolher o melhor SSD externo para você?",
    embedUrl: "https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "5",
    title: "Dicas de fotografia com Drone Explorer 4K",
    embedUrl: "https://www.youtube.com/embed/watch?v=dQw4w9WgXcQ",
  },
];
