# Portal BPBL

Portal e Acervo Digital da Biblioteca Pública Benedito Leite (São Luís – MA).

Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

```
src/
  app/                 rotas, layout (cabeçalho + rodapé) e globals.css (tokens)
  components/
    ui/                componentes base reutilizáveis
    layout/            Cabecalho, Navegacao, Rodape, Logo, MarcadorPagina
    fachada/           desenho animado da fachada
    home/              seções da página inicial
    biblioteca/        seções da página A Biblioteca
    livros/            capa de livro e livro 3D (usados na Biblioteca e no Acervo)
    noticias/          lista, notícia, estante de aquisições
    acervo/            busca, filtros, grade de obras e ficha
    leitor/            prévia de PDF (LeitorPdf) e PreviaPdf para qualquer link de PDF
  conteudo/            textos fixos (navegação, contato, acervo...)
  lib/api/             cliente da API do BPBL
  lib/noticias/        dados das notícias (API ou exemplos)
  lib/acervo/          dados do acervo (obras, categorias, busca)
  lib/texto/           caixa alta → caixa normal, itálico do título, links (slug)
public/
  icones/              ícones SVG
  imagens/             fotos e mapa
```

Textos, links e horários ficam em `src/conteudo/`. Para mudar um conteúdo, edite ali, não nos componentes.

## Design system

Tokens em `src/app/globals.css`, usados como classes do Tailwind (`bg-papel`, `text-vinho`, `font-titulo`...).

| Token          | Cor       | Uso                                  |
| -------------- | --------- | ------------------------------------ |
| `papel`        | `#f4f1ec` | fundo principal                      |
| `papel-claro`  | `#fbf8f2` | campo de busca                       |
| `areia`        | `#f0ece4` | seções alternadas                    |
| `amarelo-claro`| `#f6ebc6` | painel do Acervo Digital             |
| `creme`        | `#f1ede6` | texto sobre fundos escuros           |
| `linha`        | `#d8cdbe` | divisórias e prateleiras             |
| `tinta`        | `#2a211c` | texto principal, botão escuro        |
| `marrom`       | `#4a3d34` | texto de apoio                       |
| `cinza`        | `#6b5d52` | rótulos, metadados                   |
| `vinho`        | `#820a1e` | destaque, links, botão vinho         |
| `amarelo`      | `#fae083` | botão de busca                       |
| `livro-*`      | —         | cores das lombadas e estantes        |

Fontes: **Lora** (`font-titulo`) para títulos e **Crimson Pro** (`font-texto`) para textos.

## Componentes base (`@/components/ui`)

```tsx
import { Botao, CampoBusca, Container, Enfase, LinkSeta, Paginacao, Rotulo, Titulo } from "@/components/ui";

<Botao href="/acervo">Entrar no Acervo Digital</Botao>
<Botao variante="vinho" versalete href="/a-biblioteca">Conheça a história</Botao>
<Botao variante="contorno" onClick={...}>WhatsApp</Botao>

<Rotulo centralizado>Acervo Digital</Rotulo>
<Titulo tamanho="destaque">Acervo histórico <Enfase vinho>desde 1821</Enfase></Titulo>
<LinkSeta href="/noticias">Todas as notícias</LinkSeta>
<CampoBusca action="/acervo" />
<Paginacao pagina={2} totalPaginas={10} href={(n) => `/noticias/pagina/${n}`} rotulo="Páginas de notícias" />
<Container>...</Container>
```

| Componente   | Props principais                                                                 |
| ------------ | -------------------------------------------------------------------------------- |
| `Botao`      | `variante`: `escuro` · `vinho` · `amarelo` · `contorno`; `versalete`; `href` vira link; `href` + `download` vira link de download |
| `Titulo`     | `tamanho`: `destaque` · `secao` · `card`; `as` (h1, h2...)                        |
| `Enfase`     | itálico; `vinho` para a cor de destaque                                          |
| `Rotulo`     | texto com travessão; `centralizado`                                              |
| `LinkSeta`   | link com seta →                                                                  |
| `CampoBusca` | busca única do site (Home, Acervo e Galeria): sugestões, "x" para limpar; `onPesquisar`, `termo`/`onTermo`, `sugestoes` (`null` desliga), `antesDoCampo`, `aoLado` |
| `Container`  | largura máxima de 1200px com margens laterais; `as` para trocar a tag            |
| `Paginacao`  | `pagina`, `totalPaginas`, `href(numero)`, `rotulo`; usada em Notícias e no Acervo |
| `SetaVoltar` | seta do link "Voltar" (Figma)                                                    |
| `LinkVoltar` | "Voltar" das páginas de detalhe: volta para onde a pessoa estava (com a rolagem); sem histórico, vai para `href` |
| `TextoRico`  | texto com `*itálico*`, `**negrito**`, `[links](/caminho)` e links/e-mails soltos  |
| `LinkTexto`  | link de texto: `sublinhado="ao-passar"` (padrão) ou `"sempre"` (vinho, o sublinhado some ao passar); `classeLinkTexto` para botões |
| `CabecalhoSecao` | rótulo + título (`bloco`) de seção; `subtitulo`, `tracos`, `centralizado`, `classeTitulo` |
| `TransicaoBusca` | envolve uma página com busca: `useTransicaoBusca().navegar(endereco)` troca os resultados no lugar e `ResultadosEmEspera` os esmaece enquanto carregam (Acervo e Galeria) |
| `RolarParaAncora` | rola até a âncora da URL (ex. `#albuns`) só se ela não estiver à vista |
| `NadaEncontrado` | estado vazio da busca: `titulo`, texto e `ilustracao` opcional |
| `Dialogo` | janela sobre a página (`useDialogo()` dá `ref`, `abrir`, `fechar`); fecha ao clicar fora e pausa a rolagem; `BotaoFecharDialogo` |
| `Paginacao` com `aoEscolher` | mesma paginação, mas trocando a página no lugar (sem link), como nos diretores da Biblioteca |
| `Cartao` | card claro (`tom="claro"`) ou areia (`tom="areia"`) usado em Contatos e Acessibilidade |
| `TextoRecolhivel` | em telas pequenas (até 639px) corta textos longos com esmaecimento e botão "Ver mais"; no tablet e no desktop mostra tudo (A Biblioteca) |
| `ListaMarcada` | lista com marcador vinho |
| `ListaContada` | lista com quantidade de dois dígitos (`01 Impressora braille`) |
| `Selo` | selo BPBL vermelho centralizado na borda de cima de uma faixa, com a animação de entrada (Missão, álbum da Galeria) |

Livros (`@/components/livros`): `LivroCarregando` (carregamento: livro 3D com a mesma capa que abre as folhas em leque e fecha; usado ao abrir a ficha de uma obra e o leitor de PDF, na cor da obra, e mostrado por pelo menos um ciclo da animação, 5 s, com `AberturaComLivro` e `useTempoMinimo`), `CapaLivro` (capa plana), `CapaFlutuante` (capa com sombra que sobe ao passar o
mouse, usada nos cartões do Acervo e no Regulamento), `Livro3D`, e `Estante` + `LivroDaEstante` (lista de livros que
caem na prateleira; usada em Serviços, na Home e em Notícias).

## Animações (`@/components/animacao`)

Tudo respeita "reduzir movimento" do sistema (conteúdo aparece direto) e só esconde conteúdo quando há JavaScript.

```tsx
import { Revelar } from "@/components/animacao";

<Revelar efeito="subir">...</Revelar>
<Revelar efeito="texto"><Titulo>Título que entra palavra por palavra</Titulo></Revelar>
<Revelar as="li" efeito="esquerda" atraso={i * 110}>...</Revelar>
```

| Efeito      | O que faz                                              |
| ----------- | ------------------------------------------------------ |
| `subir`     | aparece subindo (padrão)                               |
| `esquerda`  | aparece vindo da esquerda                              |
| `escala`    | aparece crescendo levemente                            |
| `desfoque`  | aparece saindo do desfoque                             |
| `texto`     | só as palavras dos títulos sobem, uma a uma            |
| `livros`    | filhos com `data-livro` sobem em sequência (`--i`)     |

- `Revelar` dispara quando o elemento entra na tela (uma vez). `atraso` em ms.
- `Titulo` já divide o texto em palavras; dentro de `Revelar efeito="texto"` elas entram em sequência.
- Entrada da tela (hero): classe `entrada` na seção + `data-entrada` nos elementos, com `[--atraso:...]`.
- Rolagem suave global com Lenis (`RolagemSuave` no layout).

## Componente `Fachada`

```tsx
import { Fachada } from "@/components/fachada";

<Fachada />
<Fachada etiquetas={false} legenda={false} />
<Fachada animada={false} />
```

| Prop        | Padrão        | Descrição                                                        |
| ----------- | ------------- | ---------------------------------------------------------------- |
| `animada`   | `true`        | Desenha a fachada ao carregar. `false` mostra o desenho pronto.  |
| `etiquetas` | `true`        | Etiquetas com linhas de chamada (só em telas a partir de 620px). |
| `legenda`   | texto da BPBL | Texto abaixo do desenho. `false` remove.                         |
| `className` | —             | Classes extras para o `<figure>`.                                |

## Serviços e espaços

`/servicos` é todo estático: os textos, contatos e regras ficam em `src/conteudo/servicos.ts`. Cada livro da
estante do topo leva à seção correspondente (`#emprestimo`, `#visitas`, `#sala-de-estudo`, `#acervo-raro`,
`#telecentro`, `#infantil`, `#normas`).
- **Contatos:** empréstimo e renovação usam o WhatsApp e o e-mail do site (`src/conteudo/biblioteca.ts`);
  visitas e a Sala de Estudo usam `informacaoutilitaria.bpbl@gmail.com`; a Terça na Biblioteca, o
  telefone 3218-9961, ramal 214.
- **Regulamento interno:** o PDF da Portaria nº 135/2025 fica em `public/documentos/regulamento-interno.pdf`;
  para trocar, substitua o arquivo (ou mude `DOCUMENTOS.regulamentoInterno`).

## API do BPBL (notícias, acervo, galeria)

Documentação: https://bpbl.ma.gov.br/swagger/ (especificação em `/api/v1/docs/json`).
Configure copiando `.env.example` para `.env.local`:

| Variável           | Para quê                                                              |
| ------------------ | --------------------------------------------------------------------- |
| `BPBL_API_URL`     | endereço do site, ex. `https://bpbl.ma.gov.br`. Sem ela, usa exemplos |
| `BPBL_API_USUARIO` | usuário da senha do Apache, enquanto ela proteger a API               |
| `BPBL_API_SENHA`   | senha do Apache (só no `.env.local`, nunca no código)                 |

**Imagens e PDFs** da API (`/uploads/...`, `/storage/...`) são entregues pelo próprio portal, na rota
`/arquivos/...` (`src/app/arquivos/[...caminho]/route.ts`). O servidor do portal busca o arquivo com o acesso
do `.env.local`, então funcionam mesmo com a senha do Apache e com `bpbl.ma.gov.br` num IP interno (que o
otimizador de imagens do Next bloquearia). A rota só aceita imagens e PDFs dessas duas pastas.

> **Anexos:** hoje os 87 PDFs de `/storage/noticias/` dão 404 no próprio servidor da API (o arquivo não está
> no caminho informado). Os links aparecem na notícia, mas só vão abrir quando o servidor corrigir isso.

Organização (as telas nunca chamam a API direto):

```
src/lib/api/cliente.ts       fetch, senha do Apache, { success, data }, caminhos → URLs completas
src/lib/noticias/            GET /api/v1/noticias  → listarNoticias, buscarNoticia, buscarDestaque...
src/lib/acervo/              GET /api/v1/acervo(/id) → listarAcervo(filtros), buscarObra(id)
src/lib/galeria/             GET /api/v1/galeria(/id) → listarAlbuns({ busca, pagina }), numerosDaGaleria, buscarAlbum(slug)
```

Cada área guarda as respostas em cache por horas, com as tags `noticias`, `acervo` e `galeria`.
Para mostrar uma publicação na hora, chame `revalidateTag("noticias", "max")` num Route Handler ou
Server Action (por exemplo, num webhook chamado pelo painel).

### Notícias

`GET /api/v1/noticias` devolve `{ success, data: [...] }` com todas as notícias (~1.080) de uma vez:

| Campo            | Como vem                                                         | Onde aparece                         |
| ---------------- | ---------------------------------------------------------------- | ------------------------------------ |
| `id`             | UUID                                                             | começo do link da notícia            |
| `titulo`         | texto (metade vem em MAIÚSCULAS, como foi cadastrado)            | título                               |
| `descricao`      | texto com quebras de linha; às vezes `<a>`, `<strong>`, `<b>`    | resumo, destaque e corpo             |
| `imagem`         | `/uploads/noticias/AAAA.MM.DD-nome.jpg` (922 de 1.078)           | foto da lista, cartaz; **data**      |
| `legenda_imagem` | texto (em 562 das 741, igual ao título)                          | legenda do cartaz                    |
| `anexos`         | um caminho `/storage/noticias/...pdf` (87)                        | "Anexos" no fim da notícia           |
| `status`         | `1` = publicada                                                  | filtro                               |

O adaptador (`src/lib/noticias/adaptador.ts`):

- mostra só `status = 1` e pagina aqui (8 por página);
- monta o link como `id-titulo` (o id é um UUID, ex. `/noticias/2cd819ca-…-terca-do-cordel`); vale pelo id, mesmo se o título mudar;
- títulos em CAIXA ALTA viram caixa normal (`src/lib/texto/caixa.ts`; siglas e nomes próprios ficam numa lista ali);
- converte a `descricao` em parágrafos: linha em branco separa parágrafos, quebra simples vira quebra de linha
  (listas), `<strong>`/`<b>` viram negrito, `<a>` e links/e-mails soltos viram clicáveis (nenhum HTML é interpretado);
- tira a data do nome da imagem (`2026.12.04-…`); sem imagem, a notícia fica sem data;
- usa a `imagem` como foto da lista e cartaz, e a `legenda_imagem` como legenda (escondida quando repete o título);
- pré-gera no build as 30 notícias e 10 páginas mais recentes; as demais são geradas no primeiro acesso;
- lista os `anexos` (PDFs) no fim da notícia;
- a API não tem categoria: todas aparecem como "Notícia". Se a API passar a enviar `data_publicacao`/`criada_em`
  ou `categoria`, o adaptador já aproveita;
- mantém a ordem da API (da mais recente para a mais antiga).

A estante "Novas aquisições" mostra as 5 últimas notícias "Novas aquisições" que trazem o PDF anexo e citam o mês
(a API não tem categoria nem endpoint de aquisições).

Formato usado pelas telas (`src/lib/noticias/tipos.ts`): `titulo` e parágrafos aceitam
`*itálico*` e `[links](/caminho)`. A notícia não tem linha fina nem ficha do evento (a API não envia).

### Acervo

Telas: `/acervo` (busca, filtros, obras) e `/acervo/[id-titulo]` (ficha com leitor de PDF).
Filtros na URL: `?q=termo&categoria=obras-raras&pagina=2` (a busca da home também usa `?q=`).

`GET /api/v1/acervo` devolve 20 obras por página (~3.300 obras, 165 páginas) e aceita `titulo`,
`categoria_id`, `data_inicial`, `data_final` e `pagina`. O que vem e o que não vem:

| Campo           | Como vem hoje                                        | Onde aparece                                  |
| --------------- | ---------------------------------------------------- | --------------------------------------------- |
| `titulo`        | texto, muitas vezes com o ano no fim ("… - 1917")    | título (o ano sai do título e vai para cima)  |
| `ano`           | vazio em todas                                       | ano tirado do título (2.392 obras); sem ano: `s/d` |
| `autor`         | vazio em todas                                       | ficha mostra "Autor" só quando vier           |
| `descricao`     | 2 obras têm                                          | cartão e ficha; sem ela o cartão mostra a categoria |
| `categoria_id`, `categoria_nome` | código e nome (sem acento, às vezes em maiúsculas) | filtro, cartão e ficha |
| `tamanho_bytes` | quase todas                                          | "PDF, 21,4 MB"                                |
| `pdf_url`       | `/uploads/acervo/….pdf` (até 476 MB)                 | leitor e botão Baixar, pela rota `/arquivos`  |

- **Busca:** a API filtra só pelo título. O campo diz "título ou autor" (como no Figma), mas o autor ainda não é cadastrado.
- **Sugestões:** `/acervo/sugestoes?q=` devolve os 4 primeiros títulos da busca.
- **Categorias:** vêm só da API, `GET /api/v1/acervo/categorias` (`listarCategorias`, em cache por horas), na ordem e
  com o nome que a API manda (o site só tira as maiúsculas). Não há lista fixa: categoria criada no painel entra no
  filtro sozinha. O painel começa com "Todas as obras" (Figma). O endereço do filtro (`?categoria=obras-raras`) é
  gerado a partir do nome.
- **Capas:** a API não tem capa; cada obra ganha uma das 10 cores do Figma, sempre a mesma para o mesmo id.
- **Leitor de PDF:** usa o pdf.js e baixa só os trechos das páginas que aparecem na tela (pedidos `Range`
  pela rota `/arquivos`). O jornal de 476 MB abre baixando ~4 MB.
- **Arquivos de apoio do pdf.js** (decodificadores de JPEG 2000/JBIG2, fontes padrão, tabelas de caracteres e
  perfis de cor): `scripts/copiar-pdfjs.mjs` copia de `node_modules/pdfjs-dist` para `public/pdfjs/` no
  `npm install`, `npm run dev` e `npm run build` (a pasta fica fora do git). Sem eles, manuscritos
  digitalizados em JPEG 2000 abrem em branco.
- **Números:** `numerosDaBusca` lê as obras na API e mostra o ano da obra mais antiga (tirado do título, porque o
  campo `ano` quase sempre vem vazio) e o total, do acervo inteiro ou da categoria escolhida, sempre pela mesma regra. Numa pesquisa, mostra
  quantas obras foram encontradas. A frase acima dos números também muda com a categoria ou a pesquisa.
- **Filtro e pesquisa** não rolam a página: os resultados mudam no lugar. Só a paginação leva para o topo das obras.
- **Ordem sem filtro:** a API devolve da obra mais recente para a mais antiga e ignora parâmetros de ordenação. Como as
  últimas cadastradas são quase todas Obras raras, a primeira página parecia filtrada. Sem filtro nem pesquisa,
  `obrasDoAcervo` lê o acervo inteiro (em cache por horas) e espalha cada categoria proporcionalmente pela lista
  (cada uma da mais recente para a mais antiga), paginando no próprio site: a primeira página traz uma obra de cada
  categoria e todas as páginas, até a última, misturam Obras raras, Manuscritos e Jornais. Com filtro ou pesquisa, a paginação é a da API.

### Galeria

`GET /api/v1/galeria?pagina=N&busca=termo` devolve `{ albuns, pagina, total_paginas, total_albuns, por_pagina }`,
sempre 8 álbuns por página, do mais recente para o mais antigo. Cada álbum tem `id`, `titulo`, `data`, `total_fotos`
e `capa` (`url`, `largura`, `altura`). `GET /api/v1/galeria/{id}` traz o mesmo e mais `fotos` (todas de uma vez).

- **`/galeria`** (Figma "Galeria — estilo Novas aquisições", busca pelo nome do álbum): 12 álbuns por página, montados
  juntando páginas da API, em três colunas com alturas alternadas como no Figma (uma coluna no celular, duas a partir
  de 480px). As colunas sempre terminam na mesma altura: o site escolhe o tamanho da última foto de cada coluna e
  estica a que ficar mais curta. A busca sugere álbuns enquanto se digita (`/galeria/sugestoes`). A frase do topo traz o total e o período ("209 álbuns publicados entre 2016 e 2026"), lidos da primeira
  e da última página; com pesquisa, quantos álbuns foram encontrados. A pesquisa troca os resultados no lugar.
- **`/galeria/{id}-{titulo}`** (Figma "Álbum (detalhe)"): faixa bege com o selo, "Álbum:" e o nome, e as fotos em
  linhas que ocupam a largura toda, no ritmo do Figma (2, 3, 2, 1 e 3 fotos por linha). A altura de cada linha é
  calculada pelas proporções reais das fotos (`largura`/`altura` da API, em `src/components/galeria/mosaico.ts`), então
  as fotos aparecem inteiras ou quase: uma foto em pé nunca vai para um espaço largo, a linha ganha mais uma foto.
  Quando ainda é preciso cortar um pouco, o corte fica mais embaixo (ponto a 30% do topo), para não cortar cabeças.
  A última linha é redistribuída com a penúltima para o mosaico sempre terminar nivelado. No celular vale a mesma
  regra, com 1 a 3 fotos por linha. Mostra 33 fotos e "Carregar mais" acrescenta outras 33. Clicar numa foto abre a
  foto ampliada, com contador, setas, teclado (← →) e gesto de arrastar no celular.
- Títulos em CAIXA ALTA viram caixa normal, como nas notícias.

## Acessibilidade no cabeçalho

Ao lado do Instagram ficam os botões de **alto contraste** e de **diminuir/aumentar o texto** (no celular, no rodapé
do menu). O contraste deixa o site em preto e tons de cinza (`src/app/contraste.css`): fundo preto, cards e livros em cinzas variados com texto claro, botões claros com texto escuro, sem sombras e com o selo redesenhado, e o texto tem dois passos para menos e dois para mais (85% a 130%) (muda o tamanho da letra da página: os tamanhos de texto ficam em `rem`, então o texto cresce e quebra linha dentro do mesmo layout, sem mudar os pontos de quebra da tela). A escolha fica salva no navegador (`localStorage`) e é aplicada antes da página aparecer
(`src/components/layout/preferencias.ts`).

## Diretores (A Biblioteca)

`GET /api/v1/diretores` devolve `{ diretores, pagina, total, total_paginas }`, com `numero`, `nome`, `data_exibicao`
("s/d" sem data) e `foto`. O portal lê todos (100 por página da API, em cache por horas, tag `diretores`) e mostra 16 por
página na seção "Ao longo dos anos, diferentes lideranças". Sem foto, aparece o logo da Biblioteca.

## Documentos em PDF

Os documentos ficam em `src/conteudo/documentos.ts`, cada um com `titulo` e `arquivo` ("Formação e desenvolvimento
de coleções" na Home, "Conhecer o SEBP-MA" e "Ver organograma" na Biblioteca, Regulamento Interno em Serviços).
Enquanto o arquivo estiver vazio, o botão não aparece.

Todo link de PDF abre a prévia no próprio clique, com o botão Baixar dentro dela: basta envolver o link com
`<PreviaPdf pdf={...} titulo={...}>` (`@/components/leitor`). Ctrl/Cmd + clique continua abrindo o arquivo em outra aba.

## Contatos e Acessibilidade

- **`/contatos`** (Figma "Atendimento e contatos"): topo "Fale com a Biblioteca" com a ilustração da fachada
  (`public/imagens/contatos/fachada.webp`), faixa com endereço, horário e como chegar, seis canais de atendimento
  (e-mails e WhatsApp) e o bloco final com o selo e o mapa interativo (o mesmo da Home, em tons de cinza como no Figma: `<MapaBiblioteca tom="cinza" />`). O botão "Como chegar" leva ao mapa.
  Textos em `src/conteudo/contatos.ts`.
- **`/acessibilidade`** (Figma "Acessibilidade (oficial)"): apresentação com atalhos para os três eixos (Física,
  Comunicacional, Bibliográfica), formação das equipes e kit entregue, "Visita e circulação", "Atendimento e atividades",
  faixa da exposição e "Acervo e tecnologia" com os números e as listas de equipamentos. Textos em
  `src/conteudo/acessibilidade.ts`.
