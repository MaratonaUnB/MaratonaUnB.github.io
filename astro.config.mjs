import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import remarkReadingTime from "remark-reading-time";
import { unified } from "@astrojs/markdown-remark";

export default defineConfig({
  site: "https://maratona.unb.br/",
  integrations: [sitemap(), icon()],
  redirects: {
    // A página "Todos os eventos" e o "Calendário de Eventos" foram unidos
    // em /eventos — mantém o link antigo funcionando (gera uma página HTML
    // com meta refresh, já que o GitHub Pages não faz redirect 301 real).
    "/calendario-de-eventos": "/eventos",
    // As notícias passaram a ficar em src/content/blog/<ano>/ e a URL ganhou
    // o ano (/blog/<ano>/<nome>). Estes redirecionamentos mantêm os links
    // antigos, de antes dessa mudança, funcionando. Notícias novas não
    // precisam entrar aqui.
    "/blog/final-brasileira-sbc-2025": "/blog/2025/final-brasileira-sbc-2025",
    "/blog/final-brasileira-sbc-2026": "/blog/2026/final-brasileira-sbc-2026",
    "/blog/ieeextreme-18-2024": "/blog/2024/ieeextreme-18-2024",
    "/blog/inscricoes-12-maratona-unb-abertas": "/blog/2024/inscricoes-12-maratona-unb-abertas",
    "/blog/inscricoes-xi-maratona-unb-abertas-2023": "/blog/2023/inscricoes-xi-maratona-unb-abertas-2023",
    "/blog/iv-competicao-feminina-de-programacao-da-unb": "/blog/2024/iv-competicao-feminina-de-programacao-da-unb",
    "/blog/ix-maratona-unb-de-programacao": "/blog/2021/ix-maratona-unb-de-programacao",
    "/blog/maratona-feminina-de-programacao-2024": "/blog/2024/maratona-feminina-de-programacao-2024",
    "/blog/maratona-feminina-de-programacao-2025": "/blog/2025/maratona-feminina-de-programacao-2025",
    "/blog/medalhas-obi-2022": "/blog/2022/medalhas-obi-2022",
    "/blog/mesa-redonda-de-programacao-competitiva": "/blog/2026/mesa-redonda-de-programacao-competitiva",
    "/blog/olimpiada-unballoon-de-informatica-2024": "/blog/2024/olimpiada-unballoon-de-informatica-2024",
    "/blog/projeto-pibex-2024": "/blog/2024/projeto-pibex-2024",
    "/blog/resultado-ieeextreme-2022": "/blog/2022/resultado-ieeextreme-2022",
    "/blog/resultado-primeira-fase-sbc-2025": "/blog/2025/resultado-primeira-fase-sbc-2025",
    "/blog/rock-lee-melhor-time-brasileiro-mundial-2021": "/blog/2022/rock-lee-melhor-time-brasileiro-mundial-2021",
    "/blog/unb-3-times-fase-latino-americana-2025": "/blog/2025/unb-3-times-fase-latino-americana-2025",
    "/blog/unb-bronze-maratona-sbc-2002": "/blog/2002/unb-bronze-maratona-sbc-2002",
    "/blog/unb-bronze-maratona-sbc-2003": "/blog/2003/unb-bronze-maratona-sbc-2003",
    "/blog/unb-bronze-maratona-sbc-2023": "/blog/2023/unb-bronze-maratona-sbc-2023",
    "/blog/unb-classifica-3-times-primeira-fase-2026": "/blog/2026/unb-classifica-3-times-primeira-fase-2026",
    "/blog/unb-e-campea-regional-2021": "/blog/2022/unb-e-campea-regional-2021",
    "/blog/unb-e-campea-regional-maratona-2022": "/blog/2022/unb-e-campea-regional-maratona-2022",
    "/blog/unb-final-mundial-icpc-luxor": "/blog/2024/unb-final-mundial-icpc-luxor",
    "/blog/unb-leva-5-times-final-brasileira-2024": "/blog/2024/unb-leva-5-times-final-brasileira-2024",
    "/blog/unb-na-maratona-de-programacao-2022": "/blog/2022/unb-na-maratona-de-programacao-2022",
    "/blog/unb-prata-maratona-sbc-2004": "/blog/2004/unb-prata-maratona-sbc-2004",
    "/blog/unb-prata-maratona-sbc-2005": "/blog/2005/unb-prata-maratona-sbc-2005",
    "/blog/unb-programadores-america-2024": "/blog/2024/unb-programadores-america-2024",
    "/blog/unb-resultados-icpc-latin-america-2026": "/blog/2026/unb-resultados-icpc-latin-america-2026",
    "/blog/unb-vice-campea-maratona-sbc-1996": "/blog/1996/unb-vice-campea-maratona-sbc-1996",
    "/blog/vii-competicao-feminina-2025": "/blog/2025/vii-competicao-feminina-2025",
    "/blog/viii-maratona-unb-de-programacao": "/blog/2020/viii-maratona-unb-de-programacao",
    "/blog/x-maratona-unb-de-programacao": "/blog/2022/x-maratona-unb-de-programacao",
    "/blog/xi-maratona-unb-de-programacao": "/blog/2024/xi-maratona-unb-de-programacao",
  },
  markdown: {
    // O Astro 7 usa outro processador de Markdown por padrão (Sätteri); o
    // `unified` mantém o pipeline remark de antes, necessário para o plugin
    // de tempo de leitura abaixo.
    processor: unified({
      remarkPlugins: [
        remarkReadingTime,
        () => {
          return function (_tree, file) {
            file.data.astro.frontmatter.minutesRead = file.data.readingTime.minutes;
          };
        },
      ],
    }),
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  // O Astro 7 passou a usar por padrão as regras de espaço do JSX ('jsx'),
  // que colam palavras separadas por quebra de linha entre elementos inline
  // (ex.: "PROBLEMA / TESTE" virava "PROBLEMA/TESTE"). `true` é o
  // comportamento do Astro 6: comprime sem mudar o que aparece na tela.
  compressHTML: true,
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
