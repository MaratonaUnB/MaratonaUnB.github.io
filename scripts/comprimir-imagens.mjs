// Reduz e recomprime imagens de public/ ANTES de irem para o repositório.
//
// Roda sozinho no commit (lint-staged, ver package.json) para toda imagem
// nova ou alterada em public/ feita por um commit local. Imagens enviadas pelo
// Pages CMS ou pela interface web do GitHub NÃO passam por aqui (o commit é
// feito pela API do GitHub, sem hooks). O Astro não otimiza o que está em public/: sem isto, uma foto de
// 20 MB do celular iria ao ar desse tamanho.
//
// Mantém o MESMO arquivo (nome e formato), então nenhum caminho muda:
// - largura/altura limitadas a LADO_MAXIMO (nunca amplia);
// - aplica a rotação do EXIF (foto de celular) e descarta os metadados;
// - JPEG/WebP recomprimidos com perda leve; PNG com paleta de cores.
// Só grava se o resultado ficar pelo menos 10% menor — rodar de novo na
// mesma imagem não piora nada.
//
// Uso manual: node scripts/comprimir-imagens.mjs public/eventos/2027/x/cover.png [...]
import { readFile, writeFile } from "node:fs/promises";
import { extname, relative } from "node:path";
import sharp from "sharp";

const LADO_MAXIMO = 1600;
const GANHO_MINIMO = 0.1;

// public/social/ é da automação do Notion (o Buffer/Telegram baixam dali);
// public/site/marcas/ são logos, que precisam ficar exatamente como vieram.
const IGNORAR = [/(^|\/)public\/social\//, /(^|\/)public\/site\/marcas\//, /\.svg$/i];

function codificar(imagem, ext) {
  switch (ext) {
    case ".jpg":
    case ".jpeg":
      return imagem.jpeg({ quality: 82, mozjpeg: true });
    case ".png":
      return imagem.png({ palette: true, quality: 85, compressionLevel: 9, effort: 10 });
    case ".webp":
      return imagem.webp({ quality: 80 });
    default:
      return undefined;
  }
}

const kb = (n) => `${Math.round(n / 1024)} KB`;
let falhou = false;

for (const arquivo of process.argv.slice(2)) {
  const nome = relative(process.cwd(), arquivo);
  if (IGNORAR.some((re) => re.test(nome))) continue;

  const ext = extname(arquivo).toLowerCase();
  try {
    const original = await readFile(arquivo);
    const imagem = sharp(original, { animated: false }).rotate().resize({ width: LADO_MAXIMO, height: LADO_MAXIMO, fit: "inside", withoutEnlargement: true });
    const codificada = codificar(imagem, ext);
    if (!codificada) continue;

    const nova = await codificada.toBuffer();
    if (nova.length <= original.length * (1 - GANHO_MINIMO)) {
      await writeFile(arquivo, nova);
      console.log(`imagem comprimida: ${nome} ${kb(original.length)} -> ${kb(nova.length)}`);
    }
  } catch (erro) {
    // Imagem corrompida ou formato que o sharp não lê: avisa e não deixa
    // passar em silêncio.
    console.error(`não consegui processar ${nome}: ${erro.message}`);
    falhou = true;
  }
}

process.exit(falhou ? 1 : 0);
