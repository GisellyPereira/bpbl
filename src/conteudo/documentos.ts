export type Documento = { titulo: string; arquivo: string };

export const DOCUMENTOS = {
  formacaoDeColecoes: {
    titulo: "Política de Formação e Desenvolvimento de Coleções",
    arquivo: "/documentos/politica-de-formacao-e-desenvolvimento-de-colecoes.pdf",
  },
  sistemaEstadual: {
    titulo: "Sistema Estadual de Bibliotecas Públicas do Maranhão",
    arquivo: "/documentos/sistema-estadual-de-bibliotecas.pdf",
  },
  organograma: { titulo: "Organograma da Biblioteca Pública Benedito Leite", arquivo: "/documentos/organograma.pdf" },
  regulamentoInterno: { titulo: "Regulamento Interno", arquivo: "/documentos/regulamento-interno.pdf" },
} satisfies Record<string, Documento>;
