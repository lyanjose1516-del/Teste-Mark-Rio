import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Ticket, Star, Globe, Award, Heart, PlayCircle } from 'lucide-react';

export const COLORS = {
  primary: '#dec17f', // Gold
  secondary: '#070c22', // Navy
  textLight: '#f3f4f6',
  textMuted: '#9ca3af',
  white: '#ffffff',
  accent: '#2c7a7b', // For Marquee background
};

export const CONTACT_INFO = {
  whatsapp: "5511999999999", 
  email: "contato@elvistribute.com",
  address: "Av. Paulista, 1000 - São Paulo, SP",
  hours: "Seg a Sex: 9h às 18h",
};

export const CONTENT = {
  pt: {
    meta: {
      title: "Elvis Tribute Legacy | O Tributo Mais Fiel",
      description: "O tributo mais fiel e respeitoso a Elvis Presley, reconhecido internacionalmente. BBC de Londres e 7 títulos internacionais."
    },
    cta: "CONTRATAR SHOW",
    menu: [
      { label: "Home", href: "#home" },
      { label: "Bio", href: "#bio" },
      { label: "Galeria", href: "#gallery" },
      { label: "Vídeo", href: "#video" },
      { label: "Shop", href: "#shop" },
      { label: "Contato", href: "#contact" },
    ],
    hero: {
      badge: "7 Títulos Internacionais",
      titlePre: "O tributo mais",
      titleHighlight1: "fiel",
      titleConnect: "e",
      titleHighlight2: "respeitoso",
      subtitle: "Reconhecido pela BBC de Londres. Um espetáculo que devolve alegria, emoção e vontade de viver ao público.",
      ctaSecondary: "ASSISTIR TRAILER"
    },
    marquee: {
      text: "AGENDA ABERTA 2026",
      subtext: "CONTRATE AGORA"
    },
    pain: {
      badge: "A Verdade",
      title: "Quando a memória de um ícone é tratada como",
      titleHighlight: "imitação",
      titlePost: "...",
      text1: "Muitos shows prometem emoção, mas entregam apenas caricaturas. O público sente quando falta respeito, quando falta verdade e quando a performance não honra a história.",
      text2: "Quem ama Elvis não quer apenas ouvir músicas soltas. Quer sentir novamente a energia, o carisma e a presença magnética que marcaram gerações.",
      highlight: "Aqui, o tributo não é performance. É missão.",
    },
    solution: {
      title: "Um espetáculo que honra o legado com fidelidade, emoção e excelência.",
      text: "Cada detalhe foi construído para respeitar a história de Elvis Presley: voz, figurino, postura, interpretação e entrega no palco.",
      subtext: "Uma experiência que atravessa gerações, conecta plateias do Brasil e do exterior e transforma cada noite em uma memória inesquecível.",
      cta: "QUERO LEVAR ESSE SHOW"
    },
    proof: {
      title: "Reconhecimento",
      titleHighlight: "Internacional",
      text: "Não se trata apenas de opinião, mas de uma trajetória consolidada com dedicação, estudo aprofundado e respeito absoluto.",
      stats: [
        { label: "BBC de Londres", value: "Aclamado" },
        { label: "Prêmios Globais", value: "7" },
        { label: "Apresentações", value: "Mundiais" },
      ]
    },
    gallery: {
      title: "Galeria do",
      titleHighlight: "Show",
      text: "Mais do que imagens, registros de uma conexão real. Alegria, lágrimas, sorrisos e memórias revividas em cada apresentação.",
      cardTitle: "Show ao Vivo",
      cardSubtitle: "Momento Inesquecível",
      cta: "VER GALERIA COMPLETA"
    },
    video: {
      badge: "Assista ao Trailer",
      title: "Sinta o",
      titleHighlight: "Legado",
      text: "Mais do que assistir, é vivenciar. É impossível não se emocionar com a energia deste tributo.",
      cta: "CONTRATAR AGORA"
    },
    bio: {
      title: "De admiração profunda a um projeto artístico de classe mundial.",
      text1: "Tudo começou com uma admiração genuína. Não apenas pelo personagem, mas pelo homem, pela história e pelo impacto cultural imenso de Elvis Presley.",
      text2: "O que era paixão virou estudo meticuloso. O estudo virou missão de vida. E essa missão se transformou em um dos trabalhos mais respeitados do cenário artístico internacional.",
      highlight: "Cada subida ao palco carrega uma responsabilidade: honrar a lenda que mudou a música para sempre."
    },
    shop: {
      title: "Loja",
      titleHighlight: "Oficial",
      text: "Produtos exclusivos da turnê. Itens colecionáveis e memórias tangíveis que permanecem muito além do palco.",
      itemTitle: "Item de Colecionador",
      itemBadge: "Exclusivo",
      itemSub: "Edição Limitada",
      cta: "COMPRAR AGORA"
    },
    finalCta: {
      title: "Pronto para oferecer ao seu público um tributo à altura de um ícone eterno?",
      text: "Se você busca emoção verdadeira, respeito histórico e um show que marca gerações, esta é a escolha definitiva.",
      ctaPrimary: "CONTRATAR SHOW",
      ctaSecondary: "FALAR NO WHATSAPP"
    },
    contact: {
      title: "Vamos conversar sobre seu evento.",
      text: "Atendimento bilíngue (Português/Inglês). Propostas personalizadas para Brasil e exterior.",
      feat1Title: "Alcance Global",
      feat1Text: "Disponibilidade para turnês internacionais com equipe técnica completa.",
      feat2Title: "Show Personalizado",
      feat2Text: "Formatos adaptáveis para teatros, eventos corporativos e grandes festivais.",
      form: {
        name: "Nome Completo",
        namePlace: "Seu nome",
        email: "Email",
        emailPlace: "seu@email.com",
        phone: "WhatsApp / Telefone",
        phonePlace: "(00) 00000-0000",
        type: "Tipo de Evento",
        typeOptions: ["Evento Corporativo", "Casamento", "Teatro / Show Aberto", "Aniversário", "Outro"],
        message: "Mensagem",
        messagePlace: "Conte um pouco mais sobre o evento...",
        submit: "ENVIAR SOLICITAÇÃO",
        whatsappMessage: "Olá! Vim do site e gostaria de um orçamento."
      }
    },
    footer: {
      bio: "O legado vive. Aclamado pela crítica e público. 7 Títulos Internacionais.",
      navTitle: "Navegação",
      legalTitle: "Legal",
      contactTitle: "Contato",
      links: {
        privacy: "Política de Privacidade",
        terms: "Termos de Uso",
        cookies: "Aviso de Cookies"
      },
      copyright: "Elvis Tribute Legacy © 2026 – Todos os direitos reservados.",
      dev: "Desenvolvido por: NortTech Marketing"
    },
    splash: {
      button: "Iniciar a Experiência",
      hint: "Toque para entrar"
    },
    legal: {
      back: "Voltar"
    }
  },
  en: {
    meta: {
      title: "Elvis Tribute Legacy | The Ultimate Tribute",
      description: "The most faithful and respectful tribute to Elvis Presley, internationally recognized. BBC London endorsed and 7 international awards."
    },
    cta: "BOOK THE SHOW",
    menu: [
      { label: "Home", href: "#home" },
      { label: "Bio", href: "#bio" },
      { label: "Gallery", href: "#gallery" },
      { label: "Video", href: "#video" },
      { label: "Shop", href: "#shop" },
      { label: "Contact", href: "#contact" },
    ],
    hero: {
      badge: "7 International Awards",
      titlePre: "The most",
      titleHighlight1: "faithful",
      titleConnect: "and",
      titleHighlight2: "respectful",
      subtitle: "Recognized by BBC London. A spectacle that brings joy, emotion, and a zest for life back to the audience.",
      ctaSecondary: "WATCH TRAILER"
    },
    marquee: {
      text: "2026 BOOKINGS OPEN",
      subtext: "BOOK NOW"
    },
    pain: {
      badge: "The Truth",
      title: "When an icon's memory is treated as an",
      titleHighlight: "imitation",
      titlePost: "...",
      text1: "Many shows promise emotion but deliver only caricatures. The audience feels when respect is missing, when truth is absent, and when the tribute fails to honor history.",
      text2: "Those who love Elvis don't just want to hear songs. They want to feel the energy, charisma, and magnetic presence that defined generations.",
      highlight: "Here, the tribute is not a performance. It is a mission.",
    },
    solution: {
      title: "A tribute that honors the legacy with fidelity, emotion, and excellence.",
      text: "Every detail has been crafted to respect Elvis Presley's history: voice, costume, posture, interpretation, and stage emotion.",
      subtext: "A show that crosses generations, connects audiences worldwide, and transforms every performance into an unforgettable experience.",
      cta: "I WANT THIS SHOW"
    },
    proof: {
      title: "International",
      titleHighlight: "Recognition",
      text: "It is not a matter of opinion, but of global prestige built with dedication, study, and absolute respect.",
      stats: [
        { label: "BBC London", value: "Acclaimed" },
        { label: "Intl. Awards", value: "7" },
        { label: "Performances", value: "Worldwide" },
      ]
    },
    gallery: {
      title: "Show",
      titleHighlight: "Gallery",
      text: "These are not just images. They are moments of joy, tears, smiles, and relived memories captured on stage.",
      cardTitle: "Live Show",
      cardSubtitle: "Unforgettable Moment",
      cta: "VIEW FULL GALLERY"
    },
    video: {
      badge: "Watch Trailer",
      title: "Feel the",
      titleHighlight: "Legacy",
      text: "More than watching, it is about experiencing. It is impossible not to feel the power of this tribute.",
      cta: "BOOK NOW"
    },
    bio: {
      title: "From deep admiration to a world-class artistic project.",
      text1: "It all started with genuine admiration. Not for the character, but for the man, the history, and the immense cultural impact of Elvis Presley.",
      text2: "What was passion became meticulous study. Study became a life mission. And that mission turned into one of the most respected works on the international scene.",
      highlight: "Every performance carries a responsibility: to honor the legend who changed music forever."
    },
    shop: {
      title: "Official",
      titleHighlight: "Store",
      text: "Official tribute merchandise. Collectible items and tangible memories that last far beyond the stage.",
      itemTitle: "Collector's Item",
      itemBadge: "Exclusive",
      itemSub: "Limited Edition",
      cta: "SHOP NOW"
    },
    finalCta: {
      title: "Ready to offer your audience a tribute worthy of an eternal icon?",
      text: "If you seek real emotion, historical respect, and a show that defines generations, this is the definitive choice.",
      ctaPrimary: "BOOK THE SHOW",
      ctaSecondary: "CHAT ON WHATSAPP"
    },
    contact: {
      title: "Let's discuss your event.",
      text: "Service in English and Portuguese. Custom proposals for events worldwide.",
      feat1Title: "Global Reach",
      feat1Text: "Available for international tours with a full technical team.",
      feat2Title: "Custom Show",
      feat2Text: "Adaptable formats for theaters, corporate events, and major festivals.",
      form: {
        name: "Full Name",
        namePlace: "Your name",
        email: "Email",
        emailPlace: "your@email.com",
        phone: "WhatsApp / Phone",
        phonePlace: "+1 (000) 000-0000",
        type: "Event Type",
        typeOptions: ["Corporate Event", "Wedding", "Theater / Public Show", "Birthday", "Other"],
        message: "Message",
        messagePlace: "Tell us a bit more about the event...",
        submit: "SEND REQUEST",
        whatsappMessage: "Hello! I visited the site and would like a quote."
      }
    },
    footer: {
      bio: "The legacy lives on. Acclaimed by critics and audiences. 7 International Awards.",
      navTitle: "Navigation",
      legalTitle: "Legal",
      contactTitle: "Contact",
      links: {
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        cookies: "Cookie Notice"
      },
      copyright: "Elvis Tribute Legacy © 2026 – All rights reserved.",
      dev: "Developed by: NortTech Marketing"
    },
    splash: {
      button: "Start Experience",
      hint: "Tap to enter"
    },
    legal: {
      back: "Back"
    }
  }
};