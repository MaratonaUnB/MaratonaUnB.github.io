// Resumo da UnB no ICPC, contado por TIME (não por aluno): é o bloco de
// números no topo de /hall-da-fama. Não dá para calcular a partir de
// hallDaFamaIcpc.ts, que conta cada aluno — um time tem 3 e a composição
// muda de um ano para outro.
//
// Zeros não aparecem na página: um nível sem medalhas mostra só as
// participações. As imagens de cada conquista ficam em public/fama/.
import dados from "./resumoUnbIcpc.json";

export type Conquista = "participacoes" | "melhorDaRegiao" | "melhorBrasileiro" | "campeao" | "ouro" | "prata" | "bronze";

export interface ResumoNivel {
  participacoes: number;
  melhorDaRegiao: number;
  melhorBrasileiro: number;
  campeao: number;
  ouro: number;
  prata: number;
  bronze: number;
  // Observações que viram asterisco no número e nota de rodapé no bloco.
  // Ex.: { participacoes: "A fase LatAm só teve 3 edições." }
  notas?: Partial<Record<Conquista, string>>;
}

// PROPOSTA — valores copiados da imagem de referência; conferir antes de publicar.
// Os números ficam em resumoUnbIcpc.json, editável pelo Pages CMS
// (app.pagescms.org → "A UnB no ICPC", ver .pages.yml) ou direto no arquivo.
type Arquivo = Record<"mundial" | "latam" | "brasil", Omit<ResumoNivel, "notas"> & { notas?: Partial<Record<Conquista, string | null>> }>;

// Notas em branco no painel não viram asterisco.
const semNotasVazias = (nivel: Arquivo["mundial"]): ResumoNivel => {
  const notas = Object.fromEntries(Object.entries(nivel.notas ?? {}).filter(([, v]) => typeof v === "string" && v.trim() !== ""));
  return { ...nivel, notas: Object.keys(notas).length > 0 ? (notas as ResumoNivel["notas"]) : undefined };
};

const arquivo = dados as Arquivo;
export const resumoUnbIcpc: Record<"mundial" | "latam" | "brasil", ResumoNivel> = {
  mundial: semNotasVazias(arquivo.mundial),
  latam: semNotasVazias(arquivo.latam),
  brasil: semNotasVazias(arquivo.brasil),
};
