export type Linha = {
  numero: string;
  nome: string;
  cor: string;
  origem: string;
  destino: string;
  duracao: string;
  frequencia: string;
  primeiroAutocarro: string;
  ultimoAutocarro: string;
  paragens: string[];
  destaque?: string;
};

export const linhas: Linha[] = [
  {
    numero: "U1",
    nome: "Centro ↔ Freamunde",
    cor: "#e60000",
    origem: "Terminal Central",
    destino: "Freamunde (Mercado)",
    duracao: "22 min",
    frequencia: "20 min",
    primeiroAutocarro: "06:30",
    ultimoAutocarro: "23:10",
    paragens: [
      "Terminal Central",
      "Câmara Municipal",
      "Hospital",
      "Escola Secundária",
      "Parque Industrial",
      "Freamunde (Igreja)",
      "Freamunde (Mercado)",
    ],
    destaque: "Linha mais movimentada",
  },
  {
    numero: "U2",
    nome: "Centro ↔ Carvalhosa",
    cor: "#0a0a0a",
    origem: "Terminal Central",
    destino: "Carvalhosa",
    duracao: "18 min",
    frequencia: "30 min",
    primeiroAutocarro: "07:00",
    ultimoAutocarro: "22:30",
    paragens: [
      "Terminal Central",
      "Praça do Município",
      "Pavilhão Desportivo",
      "Lamoso",
      "Carvalhosa (Centro)",
    ],
  },
  {
    numero: "U3",
    nome: "Centro ↔ Sanfins de Ferreira",
    cor: "#e60000",
    origem: "Terminal Central",
    destino: "Sanfins (Citânia)",
    duracao: "25 min",
    frequencia: "45 min",
    primeiroAutocarro: "07:15",
    ultimoAutocarro: "21:45",
    paragens: [
      "Terminal Central",
      "Hospital",
      "Meixomil",
      "Sanfins (Igreja)",
      "Sanfins (Citânia)",
    ],
    destaque: "Acesso à Citânia",
  },
  {
    numero: "U4",
    nome: "Hospital ↔ Estação",
    cor: "#0a0a0a",
    origem: "Hospital",
    destino: "Estação Ferroviária",
    duracao: "12 min",
    frequencia: "15 min",
    primeiroAutocarro: "06:00",
    ultimoAutocarro: "23:30",
    paragens: [
      "Hospital",
      "Centro de Saúde",
      "Câmara Municipal",
      "Terminal Central",
      "Estação Ferroviária",
    ],
    destaque: "Liga ao comboio",
  },
  {
    numero: "U5",
    nome: "Centro ↔ Penamaior",
    cor: "#e60000",
    origem: "Terminal Central",
    destino: "Penamaior",
    duracao: "20 min",
    frequencia: "40 min",
    primeiroAutocarro: "07:30",
    ultimoAutocarro: "21:00",
    paragens: [
      "Terminal Central",
      "Mercado Municipal",
      "Arreigada",
      "Penamaior (Largo)",
    ],
  },
  {
    numero: "U6",
    nome: "Circular Universitário",
    cor: "#0a0a0a",
    origem: "Terminal Central",
    destino: "Terminal Central",
    duracao: "35 min",
    frequencia: "25 min",
    primeiroAutocarro: "07:00",
    ultimoAutocarro: "20:30",
    paragens: [
      "Terminal Central",
      "Escola Secundária",
      "IPP — Pólo Pacense",
      "Residência Estudantes",
      "Pavilhão Desportivo",
      "Hospital",
      "Terminal Central",
    ],
    destaque: "Para estudantes",
  },
];
