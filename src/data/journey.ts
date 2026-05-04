import { JourneyConfig, JourneyState } from "@/types/journey";

export const journeyConfig: JourneyConfig = {
  travelerName: "Mochileiro da Estrada",
  projectName: "Diário de Estrada",
  headline: "Vivendo na estrada. Cada cidade, uma história.",
  subtitle: "Acompanhe minha jornada pelo coração do Brasil. Cada quilômetro é um aprendizado, cada pessoa é uma história, cada amanhecer é uma razão para seguir.",
  instagramUrl: "#",
  supportPix: "pix@exemplo.com",
  currentStateUf: "TO",
  storiesCount: "",
  citiesVisited: "",
  statesVisited: ""
};

export const journeyStates: JourneyState[] = [
  {
    uf: "TO",
    stateName: "Tocantins",
    summary:
      "Tocantins me acolheu com estradas vermelhas e pessoas de alma grande. Aqui aprendi que o Brasil tem mais cores do que eu imaginava.",
    cities: [
      {
        name: "Araguaína",
        description: "A primeira parada. Calorosa, vibrante e cheia de vida.",
      },
      {
        name: "Wanderlândia",
        description:
          "Um nome que parecia destinado para mim. Pequena, mas com grande coração.",
      },
      {
        name: "Tocantinópolis",
        description:
          "Onde conheci histórias de gente que escolheu ficar na simplicidade.",
      },
      {
        name: "Palmas",
        description: "Capital planejada. Futura, organizada, mas tão humana.",
      },
    ],
    milestones: [
      {
        title: "Primeira Noite na Estrada",
        description:
          "Acampei sob as estrelas e entendi por que as pessoas viajam.",
      },
      {
        title: "Comida de Avó",
        description:
          "Dona Maria compartilhou seu arroz com pequi. Conheci o Brasil pelo paladar.",
      },
      {
        title: "Sunset no Rio Tocantins",
        description:
          "O rio vermelho e o céu laranja combinavam como poucos momentos na vida.",
      },
    ],
    mainImageUrl: "/journey/tocantins.jpg",
  },
  {
    uf: "GO",
    stateName: "Goiás",
    summary:
      "Goiás é o verde que cura. Pirenópolis e Alto Paraíso me mostraram a mágica que existe no interior do Brasil.",
    cities: [
      {
        name: "Goiânia",
        description: "Capital moderna. Parques verdes, gente receptiva.",
      },
      {
        name: "Pirenópolis",
        description:
          "Casarões coloniais e cachoeiras que parecem saídas de um sonho.",
      },
      {
        name: "Alto Paraíso de Goiás",
        description:
          "Espiritual, místico, lugar de retiros e autoconhecimento.",
      },
      {
        name: "Caldas Novas",
        description: "Águas termais que aqueceram minha alma cansada.",
      },
    ],
    milestones: [
      {
        title: "Banho de Cachoeira",
        description: "Água fria, ar puro. Renasci em Pirenópolis.",
      },
      {
        title: "Observação de Estrelas",
        description:
          "Em Alto Paraíso, vi constelações que nunca tinha visto antes.",
      },
      {
        title: "Comida Goiana",
        description:
          "Guariroba, bolo de fubá, pamonha. O Brasil tem gosto.",
      },
    ],
    mainImageUrl: "/journey/goias.jpg",
  },
  {
    uf: "PA",
    stateName: "Pará",
    summary:
      "O Pará é a Amazônia pulsando. Belém é a cidade que dança ao ritmo do rio. Alter do Chão é o paraíso que ainda existe.",
    cities: [
      {
        name: "Belém",
        description:
          "A porta da Amazônia. Mercado Ver-o-Peso, açaí de verdade, história em cada rua.",
      },
      {
        name: "Marabá",
        description:
          "Coração do sul do Pará. Conheci histórias de coragem e persistência.",
      },
      {
        name: "Alter do Chão",
        description:
          "A Maldivas brasileira. Praia de rio, água cristalina, magia pura.",
      },
      {
        name: "Óbidos",
        description:
          "Vila histórica. Ruas de pedra portuguesa, casarões coloridos.",
      },
    ],
    milestones: [
      {
        title: "Açaí no Ver-o-Peso",
        description:
          "Comida tradicional. Conheci o verdadeiro açaí do povo amazônico.",
      },
      {
        title: "Banho no Rio Tapajós",
        description:
          "Alter do Chão me fez acreditar que céu e água podem ser a mesma coisa.",
      },
      {
        title: "Encontro com Ribeirinhos",
        description: "Histórias de quem vive com a floresta, não contra ela.",
      },
      {
        title: "Passeio na Floresta",
        description:
          "Respirei fundo. A Amazônia é maior do que imaginamos por documentários.",
      },
    ],
    mainImageUrl: "/journey/para.jpg",
  },
  {
    uf: "MA",
    stateName: "Maranhão",
    summary:
      "Maranhão é o encontro de histórias. São Luís colonial, Barreirinhas com seus lençóis brancos. Imperatriz pulsa com energia.",
    cities: [
      {
        name: "Imperatriz",
        description:
          "Primeira do Maranhão. Rio Tocantins, calor, gente receptiva.",
      },
      {
        name: "São Luís",
        description:
          "Patrimônio da humanidade. Azulejos portugueses, becos históricos, almas penadas.",
      },
      {
        name: "Barreirinhas",
        description:
          "Os Lençóis Maranhenses são um segredo que o Brasil guarda com ciúmes.",
      },
      {
        name: "Tutoia",
        description: "Pequena, mas marcante. Lagoas de água doce em terra de maresia.",
      },
    ],
    milestones: [
      {
        title: "Lençóis Maranhenses",
        description:
          "Dunas brancas, lagoas azuis. Parecia estar em outro planeta.",
      },
      {
        title: "Centro Histórico de São Luís",
        description:
          "Caminhei séculos atrás. Portugal em cada azulejo, Brasil em cada rua.",
      },
      {
        title: "Comida Maranhense",
        description:
          "Tacacá, arroz de cuxá. O Maranhão tem sabor próprio e inconfundível.",
      },
    ],
    mainImageUrl: "/journey/maranhao.jpg",
  },
  {
    uf: "BA",
    stateName: "Bahia",
    summary:
      "Bahia é sensação. Salvador é batuque e história. Lençóis é trekking entre montanhas. Porto Seguro é praia e descontração.",
    cities: [
      {
        name: "Salvador",
        description:
          "Capital da Bahia. Primeira capital do Brasil. Pelourinho é arte, cor e resistência.",
      },
      {
        name: "Lençóis",
        description:
          "Vale do Capão, Poço Encantado, Cachoeira da Fumaça. Natureza bruta e linda.",
      },
      {
        name: "Porto Seguro",
        description:
          "Onde o Brasil começou segundo os livros. Hoje é praia, festa e gente descontraída.",
      },
      {
        name: "Trancoso",
        description:
          "Vila boêmia. Quadrado com seus bares, praia selvagem, bohemia.",
      },
      {
        name: "Morro de São Paulo",
        description:
          "Sem carros, puro caminhar. Praias diferentes, cada uma com sua alma.",
      },
    ],
    milestones: [
      {
        title: "Batuque no Pelourinho",
        description:
          "Senti o ritmo do Brasil nas ruas de pedra da Salvador antiga.",
      },
      {
        title: "Cachoeira da Fumaça",
        description:
          "160 metros de queda. Meu medo virou alegria naquele trekking.",
      },
      {
        title: "Praia de Morro de São Paulo",
        description:
          "Dormi na areia. Acordei com o som do mar. Simples e perfeito.",
      },
      {
        title: "Encontro na Bahia",
        description:
          "Conheci outros viajantes. Histórias se cruzam. A estrada nos conecta.",
      },
    ],
    mainImageUrl: "/journey/bahia.jpg",
  },
];