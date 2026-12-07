// Depoimentos reais de ex-competidores/alunos. Só entram falas dadas e
// autorizadas por quem falou.
//
// Os textos ficam em depoimentos.json, editável pelo Pages CMS
// (app.pagescms.org → "Depoimentos", ver .pages.yml) ou direto no arquivo.
import dados from "./depoimentos.json";

export interface Depoimento {
  nome: string;
  papel: string; // ex.: "Maratonista, edição 2023" ou "Ex-aluno, hoje na empresa X"
  texto: string;
  url: string; // url para contato direto
  foto?: string; // caminho em public/depoimentos/
}

// O painel grava campos opcionais em branco como "" ou null; aqui viram ausentes.
export const depoimentos: Depoimento[] = (dados.depoimentos as (Omit<Depoimento, "foto"> & { foto?: string | null })[]).map(({ foto, ...resto }) => (foto ? { ...resto, foto } : resto));
