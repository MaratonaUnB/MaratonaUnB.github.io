// Hall da Fama do ICPC — conquistas de cada aluno da UnB, por nível
// (Mundial, LatAm, Final Brasileira). A pontuação e a ordem do ranking são
// calculadas a partir disto (ver src/data/pontuacaoIcpc.ts): a ordem dos
// alunos não importa.
//
// Cada aluno é um arquivo em src/data/hallDaFama/<nome>.json, editável pelo
// Pages CMS (app.pagescms.org → "Hall da Fama (ICPC)", ver .pages.yml) ou
// direto no arquivo. Só escreva o que a pessoa conquistou — o que ficar de
// fora (ou em branco no painel) conta como 0:
//   { "nome": "Fulana", "latam": { "participacoes": 1 }, "brasil": { "participacoes": 2, "prata": 1 } }
//
// Conquistas possíveis em cada nível: campeao (campeão geral), campeaoRegional,
// melhorBrasileiro (só Mundial e LatAm), ouro, prata, bronze, participacoes.
import type { AlunoHallDaFama, Conquista } from "./pontuacaoIcpc";

type Arquivo = Omit<AlunoHallDaFama, "mundial" | "latam" | "brasil"> & Partial<Record<"mundial" | "latam" | "brasil", Partial<Record<Conquista, number | null>>>>;

const arquivos = import.meta.glob<{ default: Arquivo }>("./hallDaFama/*.json", { eager: true });

// O painel grava campos em branco como null; aqui viram ausentes (= 0).
const limpar = (nivel?: Partial<Record<Conquista, number | null>>) =>
  nivel && (Object.fromEntries(Object.entries(nivel).filter(([, v]) => typeof v === "number" && v > 0)) as Partial<Record<Conquista, number>>);

export const hallDaFamaIcpc: AlunoHallDaFama[] = Object.values(arquivos).map(({ default: a }) => ({
  nome: a.nome,
  mundial: limpar(a.mundial),
  latam: limpar(a.latam),
  brasil: limpar(a.brasil),
}));
