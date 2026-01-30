export interface Destino {
  id: number;
  nome: string;
  imagem: string;
  descricao: string;
  localizacao: string;
  preco: string;
  melhorEpoca: string;
}

export const destinos: Destino[] = [
  {
    id: 1,
    nome: "Rio de Janeiro",
    imagem: "https://images.unsplash.com/photo-1483729558449-99ddc60c9248?w=600&h=400&fit=crop",
    descricao: "A Cidade Maravilhosa é conhecida pelo Cristo Redentor, Pão de Açúcar e suas belas praias. Rio de Janeiro oferece uma mistura única de natureza, cultura e diversão.",
    localizacao: "Rio de Janeiro, Brasil",
    preco: "A partir de R$ 1.200",
    melhorEpoca: "Dezembro a Março"
  },
  {
    id: 2,
    nome: "Salvador",
    imagem: "https://images.unsplash.com/photo-1590080876256-f96f6a0e6e5d?w=600&h=400&fit=crop",
    descricao: "Capital cultural do Brasil com o famoso Pelourinho, praias de água quente e uma rica herança afro-brasileira. Salvador é um destino imperdível para quem busca história e diversão.",
    localizacao: "Salvador, Bahia",
    preco: "A partir de R$ 900",
    melhorEpoca: "Maio a Setembro"
  },
  {
    id: 3,
    nome: "Foz do Iguaçu",
    imagem: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    descricao: "Uma das maiores maravilhas naturais do mundo. As Cataratas do Iguaçu são um espetáculo impressionante com centenas de quedas d'água em um cenário de mata tropical exuberante.",
    localizacao: "Foz do Iguaçu, Paraná",
    preco: "A partir de R$ 1.500",
    melhorEpoca: "Abril a Setembro"
  },
  {
    id: 4,
    nome: "Manaus",
    imagem: "https://images.unsplash.com/photo-1569163139394-de4798aa62b2?w=600&h=400&fit=crop",
    descricao: "Porta de entrada da Floresta Amazônica. Manaus oferece aventuras emocionantes, encontro das águas do Rio Negro com o Solimões e uma biodiversidade única no planeta.",
    localizacao: "Manaus, Amazonas",
    preco: "A partir de R$ 1.800",
    melhorEpoca: "Junho a Dezembro"
  },
  {
    id: 5,
    nome: "Bonito",
    imagem: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    descricao: "O destino perfeito para ecoturismo. Bonito é famoso por seus rios cristalinos, cavernas, mergulho em poços submersos e trilhas ecológicas em meio à natureza preservada.",
    localizacao: "Bonito, Mato Grosso do Sul",
    preco: "A partir de R$ 1.100",
    melhorEpoca: "Maio a Setembro"
  },
  {
    id: 6,
    nome: "Lençóis Maranhenses",
    imagem: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    descricao: "Um dos destinos mais exóticos do Brasil. Os Lençóis Maranhenses apresentam dunas brancas, lagoas azul-turquesa e uma paisagem que parece de outro planeta.",
    localizacao: "Lençóis, Maranhão",
    preco: "A partir de R$ 1.300",
    melhorEpoca: "Julho a Setembro"
  }
];
