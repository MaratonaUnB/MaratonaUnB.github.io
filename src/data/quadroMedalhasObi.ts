// Quadro de Medalhas da OBI — Modalidade Programação, Nível Sênior
// (alunos cursando pela primeira vez o 1º ano de graduação).
// Tabela completa, recuperada de maratona.unb.br/quadro-de-medalhas/.
//
// Os dados ficam em quadroMedalhasObi.json, editável pelo Pages CMS
// (app.pagescms.org → "Quadro de Medalhas (OBI)", ver .pages.yml) ou direto no
// arquivo. A página ordena pela classificação; empates mantêm a ordem do arquivo.
import dados from "./quadroMedalhasObi.json";

export interface MedalhaObi {
  classificacao: number;
  nome: string;
  nota: number;
  ano: number;
}

export const quadroMedalhasObi: MedalhaObi[] = [...(dados.medalhas as MedalhaObi[])].sort((a, b) => a.classificacao - b.classificacao);
