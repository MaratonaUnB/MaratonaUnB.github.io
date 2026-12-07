import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

export interface FotoHero {
  /** Versão média, usada quando o navegador não entende srcset. */
  src: string;
  /** A mesma foto em várias larguras, em WebP: o navegador baixa só a que serve à tela. */
  srcset: string;
}

// Larguras geradas para cada foto. O hero ocupa a largura toda da tela.
const LARGURAS = [640, 1024, 1600, 2400];

// Toda imagem em src/assets/hero/ entra no carrossel da home. Para adicionar
// uma foto, basta colocar o arquivo nessa pasta — não precisa editar código.
// O caminho é fixo aqui porque o import.meta.glob é resolvido pelo Vite no
// build (não aceita variável).
const arquivos = import.meta.glob<{ default: ImageMetadata }>("/src/assets/hero/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
});

/**
 * Devolve as fotos do hero já otimizadas pelo Astro (WebP, várias larguras),
 * em ordem alfabética do nome do arquivo. Fotos enviadas no tamanho original
 * da câmera não pesam mais na home: só as versões reduzidas vão para o site.
 */
export async function getHeroPhotos(): Promise<FotoHero[]> {
  const nomes = Object.keys(arquivos).sort();
  return Promise.all(
    nomes.map(async (nome) => {
      const original = arquivos[nome].default;
      const larguras = LARGURAS.filter((l) => l <= original.width);
      if (larguras.length === 0) larguras.push(original.width);
      const imagem = await getImage({ src: original, widths: larguras, format: "webp", quality: 75 });
      return { src: imagem.src, srcset: imagem.srcSet.attribute };
    }),
  );
}
