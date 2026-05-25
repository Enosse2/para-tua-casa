import { Project, Testimonial, Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Projecto de Habitação",
    description: "Criação de raiz para moradias modernas de qualquer dimensão, adaptadas ao seu terreno e orçamento.",
    iconName: "Home",
    longDescription: "Dos primeiros esboços 3D até aos desenhos executivos detalhados. Criamos a sua moradia ideal (T3, T4, Duplex) com ventilação otimizada para o clima de Matola, aproveitamento solar pleno e design moderno de alto impacto."
  },
  {
    id: 2,
    title: "Remodelação & Ampliação",
    description: "Transforme ou amplie a sua casa atual com o máximo de aproveitamento de espaço estrutural.",
    iconName: "Hammer",
    longDescription: "A sua família cresceu ou a casa precisa de rejuvenescimento? Desenhamos ampliações harmoniosas (novos quartos, suítes, espaços de lazer) e remodelações de fachadas que valorizam imediatamente o seu imóvel."
  },
  {
    id: 3,
    title: "Plantas Arquitectónicas",
    description: "Desenhos técnicos de alta precisão aprovados pelos conselhos municipais e prontos a construir.",
    iconName: "Ruler",
    longDescription: "Fornecemos todo o dossiê técnico de arquitetura e especialidades (fundações, estruturas, redes elétricas e hidráulicas). Desenhados em conformidade rigorosa com os regulamentos municipais de Moçambique."
  },
  {
    id: 4,
    title: "Supervisão de Obra",
    description: "Garantimos que a construção segue à risca o projeto aprovado, prevenindo desperdícios.",
    iconName: "HardHat",
    longDescription: "Evite erros dispendiosos cometidos por empreiteiros. Com visitas regulares e relatórios minuciosos, fiscalizamos a qualidade de betão, as armaduras e os acabamentos para que a casa seja construída exatamente como planeada."
  },
  {
    id: 5,
    title: "Arranjo Exterior & Jardim",
    description: "Zonas de lazer exteriores sofisticadas, piscinas, alpendres e paisagismo integrado.",
    iconName: "Leaf",
    longDescription: "A sua casa não termina na parede exterior. Desenhamos pavimentos exteriores, muros modernos, iluminação de jardim, churrasqueiras integradas e piscinas que criam um autêntico resort privativo no seu quintal."
  },
  {
    id: 6,
    title: "Consultoria de Construção",
    description: "Avaliação técnica de terrenos, viabilidade de projetos e planeamento rigoroso de custos.",
    iconName: "ClipboardCheck",
    longDescription: "Antes de comprar um terreno ou começar a escavar, analisamos a topografia, orientamos no licenciamento administrativo e criamos estimativas detalhadas de custos para que saiba exatamente quanto vai investir."
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Moradia T4 Premium Matola",
    category: "Moradia",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    description: "Moradia contemporânea de dois pisos com linhas retas, aberturas envidraçadas generosas e excelente ventilação natural.",
    location: "Matola C700, Matola",
    area: "340 m²",
    timeline: "4 meses para projeto"
  },
  {
    id: 2,
    title: "Remodelação e Espaço Gourmet",
    category: "Remodelação",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "Modernização completa de quintal com instalação de alpendre gourmet, piscina revestida em pedra natural e iluminação cénica.",
    location: "Belo Horizonte, Boane",
    area: "180 m²",
    timeline: "2 meses para projeto e início"
  },
  {
    id: 3,
    title: "Planta Executiva Duplex T5",
    category: "Planta",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    description: "Dossiê técnico integral com soluções estruturais avançadas de betão armado e projeto elétrico inteligente para moradia de luxo.",
    location: "Maputo (Zimpeto)",
    area: "420 m²",
    timeline: "3 semanas de elaboração"
  },
  {
    id: 4,
    title: "Showroom Comercial Matola",
    category: "Comercial",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    description: "Fachada comercial com revestimento premium e interiores amplos, otimizados para circulação de clientes e iluminação fada.",
    location: "Matola Rio",
    area: "290 m²",
    timeline: "2.5 meses de design"
  },
  {
    id: 5,
    title: "Moradia T3 Clássica Acolhedora",
    category: "Moradia",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    description: "Casa térrea de alto padrão projetada com amplas varandas suspensas e telhado cerâmico elegante, perfeita para acolher a família de forma aconchegante.",
    location: "Matola Gare",
    area: "210 m²",
    timeline: "1.5 meses para projeto"
  },
  {
    id: 6,
    title: "Design de Interiores Residencial",
    category: "Remodelação",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    description: "Conceito de open-plan integrando cozinha, sala de jantar e estar com materiais locais, granito nacional e iluminação sofisticada.",
    location: "Machava, Matola",
    area: "140 m²",
    timeline: "1 mês"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Emídio Muchanga",
    role: "Empreendedor & Pai de Família",
    location: "Matola J",
    comment: "A equipa do Projeto para Tua Casa superou todas as expectativas! Já tinha o terreno e queria começar a construir a nossa moradia sem demoras. No WhatsApp a comunicação foi fluida, me enviaram a maquete 3D fantástica e as plantas prontas rapidamente. Recomendo de olhos fechados!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
  },
  {
    id: 2,
    name: "Sílvia Langa",
    role: "Gestora Comercial",
    location: "Zimpeto, Maputo",
    comment: "Eu tinha muito medo de iniciar uma remodelação e me perder em prazos ou orçamentos absurdos. Com a consultoria deles, redesenhamos a fachada e a suite da nossa moradia de forma rápida, económica e com muito bom gosto. O acompanhamento é excecional!",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
  },
  {
    id: 3,
    name: "Dércio Tembe",
    role: "Diáspora Moçambicana na África do Sul",
    location: "Matola C700",
    comment: "Viver fora torna difícil gerir construções em Moçambique. Eles fizeram o projeto completo da nossa duplex e supervisionam as etapas da obra reportando tudo. Sinto total segurança e tranquilidade com este nível de profissionalismo e transparência.",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
  }
];

export const FAQS = [
  {
    question: "Quanto tempo demora a receber o meu projeto?",
    answer: "Os nossos projetos habitacionais simples costumam ficar prontos em 2 a 4 semanas. Remodelações e projetos executivos mais céleres podem demorar menos tempo, dependendo da escala."
  },
  {
    question: "O projeto vem completo para dar entrada no Município?",
    answer: "Sim! Entregamos todas as especialidades exigidas (plantas arquitetónicas, fundações, águas, esgotos e eletricidade), assinadas por engenheiros licenciados prontos para submissão municipal."
  },
  {
    question: "Não moro em Moçambique, posso gerir o projeto à distância?",
    answer: "Absolutamente. Quase 40% dos nossos clientes residem na África do Sul ou Europa. Realizamos reuniões online e reportamos diariamente as coordenadas via WhatsApp."
  },
  {
    question: "Como funciona a forma de pagamento?",
    answer: "Dividimos o valor em parcelas adequadas a cada entrega de etapa do projeto. Aceitamos transferências bancárias, pagamentos móveis (M-Pesa e e-Mola) com emissão de faturas formais."
  }
];
