export type Documento = { titulo: string; arquivo: string };

export const DOCUMENTOS = {
  formacaoDeColecoes: { titulo: "Política de Formação e Desenvolvimento de Coleções", arquivo: "" },
  sistemaEstadual: {
    titulo: "Sistema Estadual de Bibliotecas Públicas do Maranhão",
    arquivo: "/documentos/sistema-estadual-de-bibliotecas.pdf",
  },
  organograma: { titulo: "Organograma da Biblioteca Pública Benedito Leite", arquivo: "" },
  regulamentoInterno: { titulo: "Regulamento Interno", arquivo: "/documentos/regulamento-interno.pdf" },
} satisfies Record<string, Documento>;
