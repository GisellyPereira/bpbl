# Portal BPBL

Portal da Biblioteca Pública Benedito Leite. Next.js, TypeScript e Tailwind CSS.

## Rodar

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abra http://localhost:3000.

Em produção:

```bash
npm install
npm run build
npm start
```

Variáveis no `.env.local`:

- `BPBL_API_URL`: endereço da API (`https://bpbl.ma.gov.br/sgc`)
- `BPBL_API_USUARIO` e `BPBL_API_SENHA`: acesso à API
- `BPBL_SITE_URL`: endereço do portal (opcional, padrão `https://bpbl.ma.gov.br`)

## Estrutura

```
src/
  app/            páginas e layout
  components/
    ui/           componentes base
    layout/       cabeçalho e rodapé
    animacao/     animações
    home/         página inicial
    biblioteca/   A Biblioteca
    servicos/     Serviços
    noticias/     Notícias
    galeria/      Galeria
    acervo/       Acervo
    contatos/     Contatos
    acessibilidade/ Acessibilidade
    livros/       capas e livros 3D
    leitor/       prévia de PDF
    fachada/      desenho da fachada
  conteudo/       textos, links e horários
  lib/            acesso à API (notícias, acervo, galeria, diretores)
public/
  documentos/     PDFs
  imagens/        fotos
  icones/         ícones
```
