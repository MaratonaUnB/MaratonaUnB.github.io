# Como contribuir com o site da Maratona de Programação — UnB

Este site é gerado a partir de arquivos deste repositório. Publicar uma notícia, adicionar um evento ou corrigir um
texto é **editar um arquivo e abrir um Pull Request (PR)** — o site publica sozinho depois que o PR é aceito (veja [
`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

Você **não precisa instalar nada nem saber Git de verdade** para as tarefas mais comuns — dá para editar tudo pelo
navegador, direto no site do GitHub. As instruções abaixo assumem esse caminho; se você já usa Git localmente, siga o
fluxo que preferir.

## Publicar uma notícia

1. Abra a pasta [`src/content/blog`](src/content/blog) e entre na subpasta do ano da notícia (ex.: `2027/`; se ainda
   não existir, digite `2027/` antes do nome do arquivo no passo 3 e o GitHub cria a pasta).
2. Clique em **Add file → Create new file**.
3. Nomeie o arquivo em minúsculas e com hífen, terminando em `.md` — por exemplo `unb-campea-regional-2027.md`. A
   notícia fica em `/blog/<ano>/<nome-do-arquivo>` (ex.: `/blog/2027/unb-campea-regional-2027`).
4. Cole o conteúdo neste formato (o bloco entre `---` é obrigatório):

   ```md
   ---
   title: "Título da notícia"
   description: "Um resumo de uma frase, usado nos cards e no compartilhamento."
   pubDate: 2027-03-10
   author: "Seu Nome"
   category: "noticias"
   tags: ["icpc", "resultado"]
   ---

   Corpo da notícia em Markdown. Pode usar **negrito**, [links](https://exemplo.com),
   listas, etc.
   ```

- `category` aceita: `noticias`, `extensao`, `eventos-anteriores`.
- `tags` é opcional, mas ajuda bastante na organização — escolha 1 a 3 da lista abaixo (podemos sempre sugerir uma nova
  tag no PR se nenhuma encaixar):

  | Tag                 | Use para                                                                                             |
  | ------------------- | ---------------------------------------------------------------------------------------------------- |
  | `maratona-unb`      | Notícias sobre a própria Maratona UnB de Programação (o evento anual)                                |
  | `icpc`              | ICPC / Maratona SBC de Programação e suas fases                                                      |
  | `obi`               | Olimpíada Brasileira de Informática                                                                  |
  | `maratona-feminina` | Maratona/Competição Feminina de Programação                                                          |
  | `ieeextreme`        | IEEExtreme                                                                                           |
  | `unballoon`         | Atividades do grupo estudantil UnBalloon                                                             |
  | `extensao`          | Cursos preparatórios, grupos de estudo, editais do projeto                                           |
  | `resultado`         | Resultado/classificação de uma competição (combine com a tag do evento, ex. `["icpc", "resultado"]`) |

- `image` é opcional — se tiver uma foto **específica dessa notícia**, suba o arquivo em `public/blog/<ano>/` e referencie o
  caminho, ex.:
  `image: "/blog/minha-foto.jpg"`. Não reaproveite fotos de
  `public/eventos/` ou `public/galeria/` aqui — veja "Onde colocar cada imagem" abaixo.

5. Role até o final da página, escreva uma mensagem de commit curta (ex.:
   "Adiciona notícia sobre X") e escolha **"Create a new branch for this commit and start a pull request"**.
6. Clique em **Propose changes** e depois em **Create pull request**.

Alguém com acesso de aprovação revisa e faz o merge. Depois disso o site publica sozinho em alguns minutos.

## Adicionar/editar um evento (calendário e edições da Maratona UnB)

Todo o calendário de eventos — fases de OBI/ICPC, competições parceiras e as edições da própria Maratona UnB — vem de
arquivos em
[`src/content/eventos`](src/content/eventos), **um arquivo por evento**. A tabela em `/eventos` (agrupada por ano) e o
destaque "🏆 Próximo Evento" da home são montados **automaticamente** a partir desses arquivos — não existe mais nenhuma
lista para editar à parte.

1. Abra `src/content/eventos/<ano>/` (crie a pasta do ano se ainda não existir — é só uma forma de organizar os
   arquivos, não afeta nada no site: o agrupamento por ano na tabela vem da data, não da pasta).
2. Clique em **Add file → Create new file** e nomeie o arquivo em minúsculas e com hífen, ex. `xv-maratona-unb-2027.md`
   ou `obi-fase-1-2027-06-10.md`.
3. Cole o conteúdo mínimo (só um evento de calendário, sem página própria):

   ```md
   ---
   title: "Nome do evento"
   date: 2027-06-10
   status: "confirmado" # "realizado" | "confirmado" | "a-confirmar" | "adiado"
   ---
   ```

- `status` é opcional (padrão `"confirmado"`) — atualize conforme o evento evolui (`a-confirmar` → `confirmado` →
  `realizado`, ou `adiado`
  se for o caso).
- `endDate` é opcional, só para eventos de múltiplos dias (ex. `endDate: 2027-06-12`).

4. Se o evento também merece uma **página própria** (como as edições da Maratona UnB), acrescente `temPagina: true` e
   escreva o conteúdo em Markdown depois do segundo `---`:

   ```md
   ---
   title: "XV Maratona UnB de Programação"
   date: 2027-09-20
   local: "LINF — Laboratório de Informática, Campus Darcy Ribeiro"
   horario: "8h" # opcional, horário de início
   mapaUrl: "https://goo.gl/maps/..." # opcional, vira o link "Ver mapa"
   status: "confirmado"
   temPagina: true
   cover: "/eventos/2027/xv-maratona-unb-2027/cover.jpg" # opcional; pasta = nome do arquivo do evento
   coverAlt: "Descrição da imagem" # opcional
   inscricoesUrl: "https://..." # opcional, vira o botão "Inscreva-se"
   resultadosUrl: "https://..." # opcional, vira o botão "Ver resultados" (só com status "realizado")
   albumUrl: "https://photos.app.goo.gl/..." # opcional, link do álbum no Google Fotos; vira a caixa "Fotos do evento"
   albumCapa: "/galeria/2027/xv-maratona-unb-2027/albumCapa.jpg" # opcional, capa do álbum; o arquivo vai em public/galeria/
   tag: ["unb"] # opcional: "unb", "icpc", "ieee", "sbc" ou "meninas" (ou várias: ["unb", "meninas"]); vira pílula colorida
   ---

   Um parágrafo (ou poucos) descrevendo o evento em Markdown — sem
   precisar repetir data/horário/local aqui, pois isso já vira um card
   automático logo abaixo da capa, montado a partir dos campos acima.
   ```

   Não é preciso escrever `## Resumo` nem uma lista de bullets com Evento/Data/Local — esses dados já aparecem no card.
   O corpo em Markdown é só para o texto livre (descrição, cronograma, links extras etc.). O botão de inscrição e a
   seção de dúvidas (com o e-mail de contato) também são automáticos — não precisa adicioná-los no Markdown.

   **Depois que o evento acontecer**, mude `status` para `"realizado"`, apague a linha `inscricoesUrl` e acrescente
   `resultadosUrl` com o link do placar. Com `status: "realizado"`, a página esconde automaticamente as caixas de
   inscrição e de dúvidas e passa a mostrar a caixa "Resultados" (veja `xiv-maratona-unb-2026.md` como exemplo).

   Sem `temPagina: true`, o evento aparece só como linha na tabela (é o caso da maioria — fases de OBI, ICPC,
   competições externas).

5. Se tiver uma imagem de capa, suba o arquivo em `public/eventos/<ano>/`
   (Add file → Upload files) **antes** de referenciá-lo no `cover:`. Uma imagem que se repete em vários eventos (ex.: o
   logo genérico da Maratona SBC, usado em várias fases nacionais) pode ficar direto em
   `public/eventos/` (sem subpasta de ano), já que não é exclusiva de uma edição.

O bloco "Último evento / Próximo evento" (home e `/eventos`) se atualiza sozinho, a partir de **todos** os eventos:

- **Último evento**: o mais recente com `status: "realizado"`. Um evento só aparece aqui depois que alguém muda o status
  dele para `"realizado"`.
- **Próximo evento**: o primeiro com `status: "confirmado"` que ainda não terminou (vale até o fim do último dia, no
  horário de Brasília). Eventos "a confirmar" ou "adiados" não entram.

Eventos com página própria ganham o link "Ver detalhes"; os demais aparecem só com data e local. Não existe link fixo
para trocar todo ano — basta manter status e datas certos.

## Onde colocar cada imagem

O site tem pastas de imagens com propósitos diferentes — usar a errada é o motivo mais comum de imagem "estranha"
aparecendo no lugar errado:

| Pasta                                           | Serve para                                                                                                             | Referenciada por                                 |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `public/blog/<ano>/`                            | Foto **exclusiva de uma notícia**                                                                                      | `image:` em `src/content/blog/<ano>/*.md`        |
| `public/eventos/<ano>/<evento>/cover.<ext>`     | Capa/cartaz **de um evento**; `<evento>` é o nome do arquivo `.md` sem extensão. Prefira subir pelo painel (Pages CMS) | `cover:` em `src/content/eventos/<ano>/*.md`     |
| `public/galeria/<ano>/<evento>/albumCapa.<ext>` | **Capa do álbum de fotos** de um evento (o álbum completo fica no Google Fotos).                                       | `albumCapa:` em `src/content/eventos/<ano>/*.md` |
| `src/assets/hero/`                              | Fotos do **hero da home** (a faixa grande no topo, com o título por cima)                                              | nenhuma — lidas automaticamente, ver abaixo      |

Uma imagem usada por vários eventos (como o logo da Maratona SBC) deve ser copiada para a pasta de cada um.

### Tamanho das imagens

Não precisa redimensionar antes de subir. Ao fazer **commit** local (pelo git, no seu computador),
toda imagem nova ou alterada em `public/` é reduzida para no máximo 1600 px no lado maior e recomprimida, mantendo o
mesmo nome e formato — ver [`scripts/comprimir-imagens.mjs`](scripts/comprimir-imagens.mjs). Ficam de fora
`public/social/` (da automação do Notion) e `public/site/marcas/` (logos).

Isso roda no computador de quem faz o commit. **Quem sobe imagem pelo Pages CMS ou pela interface web do GitHub não passa por ela**: nesse
caso, reduza a imagem antes (algo abaixo de ~500 KB) ou rode depois, localmente:

```bash
npm run imagens -- public/eventos/2027/meu-evento/cover.jpg
```

### Fotos do hero da home

Diferente das outras, essa pasta **não precisa editar nenhum arquivo de código nem apontar caminho em lugar nenhum**:
toda imagem (`.jpg`, `.jpeg`,
`.png` ou `.webp`) colocada em `src/assets/hero/` entra automaticamente no sorteio — a cada carregamento da home, o
site escolhe uma aleatoriamente para mostrar. Para adicionar uma foto nova, é só subir o arquivo nessa pasta (Add file →
Upload files) e abrir o PR; para remover uma foto do sorteio, basta apagar o arquivo. Prefira fotos horizontais e com
boa iluminação no centro, já que o texto do título fica sobreposto por cima com um degradê escuro.

O site gera sozinho versões reduzidas em WebP de cada foto, então não precisa redimensionar antes. Mesmo assim, evite
subir arquivos enormes (dezenas de MB, direto da câmera): eles ficam para sempre no histórico do repositório. Algo em
torno de 2.500 px de largura já sobra.

Regra prática: **cada imagem tem um dono só**. Não aponte o `image:` de uma notícia para uma foto que já é a `cover:` de
um evento (nem vice-versa) — mesmo que pareçam relacionadas, são coisas editadas em momentos diferentes e um PR que
troca a capa do evento acaba mudando a foto da notícia sem querer. Se a mesma imagem faz sentido em dois lugares,
duplique o arquivo.

## Outros conteúdos editáveis sem tocar em código

| O que editar                            | Onde                                                                                                                                                                   |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Quadro de Medalhas (OBI)                | Pages CMS, ou `src/data/quadroMedalhasObi.json`                                                                                                                        |
| Hall da Fama (ICPC)                     | Pages CMS, ou `src/data/hallDaFama/<aluno>.json` (um por aluno) e `src/data/resumoUnbIcpc.json` (resumo da UnB); a regra de pontos fica em `src/data/pontuacaoIcpc.ts` |
| Posts do Instagram na Galeria           | `src/data/instagramPosts.ts` (cole a URL do post)                                                                                                                      |
| Depoimentos                             | Pages CMS, ou `src/data/depoimentos.json` — só publicar falas reais e autorizadas por quem as deu                                                                      |
| Links de imprensa                       | `src/data/imprensa.ts`                                                                                                                                                 |
| Menu, e-mail, redes sociais, apoiadores | `src/config/site.ts`                                                                                                                                                   |

Os que não estão no painel são arrays/objetos TypeScript simples — dá para editar seguindo o padrão dos itens já
existentes, mesmo sem saber programar. Preste atenção especial à vírgula entre um item e outro do array e às aspas ao
redor de cada texto — um JSON/TypeScript mal formatado quebra o build (veja a seção abaixo).

### Formato de um depoimento

Pelo painel é um formulário. No arquivo `depoimentos.json`, cada item da lista `depoimentos` segue esta forma (em
JSON, chaves também entre aspas e sem vírgula depois do último campo):

```json
{
  "nome": "Nome da pessoa",
  "papel": "Ex-aluno, edição 2023",
  "texto": "O depoimento em si.",
  "url": "https://...",
  "foto": "/depoimentos/nome.jpg"
}
```

`url` é o link para contato/perfil da pessoa.

`foto` é opcional: sem ela, o card aparece só com nome, papel e texto (sem avatar).

## O que acontece se eu errar alguma coisa?

Cada conteúdo tem um "schema" (uma lista de campos obrigatórios) definido em
[`src/content.config.ts`](src/content.config.ts). Se faltar um campo obrigatório ou a data estiver num formato inválido,
o **build falha** — o GitHub mostra um X vermelho no PR em vez de publicar algo quebrado. Nesse caso, abra a aba
**Checks** do PR, veja a mensagem de erro (costuma apontar o campo e o arquivo exatos) e corrija.

## Rodando o site localmente (opcional, para quem já usa Git)

```bash
npm install
npm run dev       # http://localhost:4321, com hot-reload
npm run build     # build de produção em dist/
npm run check     # typecheck do Astro
```

### Painel de edição (Pages CMS)

Para editar pelo navegador, sem instalar nada: abra **https://app.pagescms.org**, entre e escolha o repositório do
site. Há formulários para **Notícias**, **Eventos**, **Hall da Fama**, **A UnB no ICPC**, **Quadro de Medalhas** e
**Depoimentos**, configurados em [`.pages.yml`](.pages.yml). Cada "Save" vira um **commit direto na branch** escolhida no
topo do painel — na `main`, isso já publica o site (o deploy roda sozinho em alguns minutos).

- **Quem pode entrar**: quem tem permissão de escrita no repositório entra com a conta do GitHub. Quem não tem conta
  no GitHub pode ser convidado por e-mail por um administrador do projeto no Pages CMS (tela "Collaborators").
- **Notícia nova**: igual aos eventos, o nome do arquivo começa pelo ano atual (`2026/nome-da-noticia.md`) e o ano
  entra na URL (`/blog/2026/nome-da-noticia`). Não renomeie nem mude de pasta uma notícia já publicada: o link dela muda.
- **Evento novo**: o nome do arquivo começa pelo ano atual (`2026/nome-do-evento.md`). Para um evento do ano seguinte,
  troque o ano no campo do nome do arquivo ao criar. A URL da página usa só a parte depois da barra.
- **Imagens**: capa de evento, capa do álbum e imagem de notícia têm upload pelo painel. Prefira a pasta do próprio
  evento (`public/eventos/<ano>/<evento>/`). As imagens enviadas por aqui **não são comprimidas automaticamente** —
  reduza fotos de celular antes (veja [Tamanho das imagens](#tamanho-das-imagens)). Fotos do topo da home ficam na
  biblioteca "Fotos do topo da home".
- **Hall da Fama**: deixe em branco o que a pessoa não conquistou (conta como 0).
- Ao salvar, o arquivo pode ser reformatado (aspas, comentários `# ...` do YAML, quebras do Markdown). É só formatação.
- Posts do Instagram, links de imprensa e menu continuam editados direto no arquivo (`src/data/*.ts`,
  `src/config/site.ts`).

## Publicação

O deploy é automático via GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)): todo push na
branch `main` gera o build e publica no GitHub Pages. Não existe preview automático de PR (limitação do GitHub Pages) —
para conferir como o resultado fica antes do merge, rode `npm run dev` ou `npm run build && npm run preview`
localmente, ou peça para quem for revisar o PR fazer isso.

## Dúvidas

Fale com <maratona@unb.br> ou abra uma issue neste repositório.
