import { defineCollection } from "astro:content";
import { z } from "astro:schema";
import { glob } from "astro/loaders";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { TAG_IDS } from "./data/tagsEvento";

// O Pages CMS grava um campo deixado em branco como "" (ou null), não o
// remove do arquivo. Para campos opcionais com formato (data, URL, caminho de
// arquivo), "" tem que valer como "não preenchido", senão o build falha.
const emBranco = (v: unknown) => (v === "" || v === null ? undefined : v);

const blog = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/blog",
    // O id (e a URL) vem SEMPRE do caminho do arquivo, com a pasta do ano:
    // 2026/x.md → /blog/2026/x. Sem isto, o glob usaria o campo `slug` do
    // frontmatter (gravado pela automação do Notion) e a notícia perderia o
    // ano na URL, colidindo com os redirecionamentos do astro.config.mjs.
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    image: z.string().optional(),
    // Texto alternativo da capa. Sem isso o <img> cai no título do post,
    // que descreve a notícia mas não a imagem.
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).optional(),
    category: z.string().optional(),
    // Destaque editorial. Ainda não é lido por nenhuma página; existe aqui
    // porque a automação do Notion já o preenche.
    featured: z.boolean().optional().default(false),

    // --- Campos gravados pela automação Notion -> site (workflow do n8n).
    // Um post escrito à mão não precisa de nenhum deles.
    //
    // `slug` é informativo: a URL da notícia vem do CAMINHO DO ARQUIVO,
    // com a pasta do ano (src/content/blog/2026/x.md → /blog/2026/x, via
    // post.id em src/pages/blog/[...slug].astro), não deste campo. Ele fica
    // registrado para quem lê o arquivo entender de onde saiu o nome.
    slug: z.string().optional(),
    source: z.literal("notion").optional(),
    // Identidade forte da notícia: é por ele que o fluxo reconhece uma
    // republicação e reescreve ESTE arquivo em vez de criar um post novo.
    // Não editar à mão.
    notionId: z.string().optional(),
  }),
});

// Calendário consolidado de eventos de programação competitiva ligados à
// UnB (Maratona UnB, fases de OBI/ICPC, competições parceiras etc). Cada
// arquivo é um evento; organize-os em subpastas por ano dentro de
// src/content/eventos/ (a subpasta é só para organização — o agrupamento
// por ano na página vem da data, não da pasta). A URL da página (quando
// `temPagina: true`) usa só o nome do arquivo, não o caminho da subpasta.
const eventos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/eventos" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    endDate: z.preprocess(emBranco, z.coerce.date().optional()),
    local: z.string().optional(),
    // Horário de início (ex.: "8h"), exibido no card de informações da
    // página do evento (só relevante com temPagina: true).
    horario: z.string().optional(),
    // Link para o mapa do local (ex.: Google Maps), exibido junto ao
    // endereço no card de informações.
    mapaUrl: z.string().optional(),
    status: z.enum(["realizado", "confirmado", "a-confirmar", "adiado"]).optional().default("confirmado"),
    // Se true, o corpo em Markdown do arquivo vira uma página própria em
    // /eventos/<slug>. Se false (padrão), o evento só aparece como linha
    // na tabela do calendário.
    temPagina: z.boolean().optional().default(false),
    // Marca o evento a ser destacado no bloco "🏆 Próximo Evento" da home
    // (normalmente só as edições da própria Maratona UnB).
    destaque: z.boolean().optional().default(false),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    inscricoesUrl: z.string().optional(),
    // Link para o placar/relatório final. Só aparece na página do evento
    // quando status é "realizado" (que também esconde inscrições e dúvidas).
    resultadosUrl: z.string().optional(),
    // Álbum de fotos do evento, hospedado fora do site (Google Fotos). Vira
    // a caixa "Fotos do evento" na página do evento.
    albumUrl: z.preprocess(emBranco, z.url().optional()),
    // Foto de capa do álbum, guardada no repositório em public/galeria/
    // (ex.: "/galeria/2026/xiv-maratona-unb-2026/albumCapa.jpg"). Sem ela, a
    // caixa usa o `cover` do evento. O build falha se o arquivo não existir, para uma
    // capa esquecida não ir ao ar como imagem quebrada. process.cwd() é a
    // pasta Codigo/, de onde o build roda (mesmo critério de heroPhotos.ts).
    albumCapa: z.preprocess(
      emBranco,
      z
        .string()
        .refine((caminho) => caminho.startsWith("/") && existsSync(join(process.cwd(), "public", caminho)), {
          message:
            'arquivo da capa do álbum não encontrado — ele precisa estar em Codigo/public/ (ex.: albumCapa: "/galeria/2026/evento/albumCapa.jpg" → Codigo/public/galeria/2026/evento/albumCapa.jpg)',
        })
        .optional(),
    ),
    // Pílulas coloridas (UnB, ICPC, IEEE, SBC, Meninas...) na tabela e na página do evento.
    // Aceita uma só (`tag: "icpc"`) ou várias (`tag: ["unb", "icpc"]`); os
    // valores válidos e as cores ficam em src/data/tagsEvento.ts.
    tag: z
      .union([z.enum(TAG_IDS), z.array(z.enum(TAG_IDS))])
      .optional()
      .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : [v])),
  }),
});

export const collections = { blog, eventos };
