import type { VocabWord } from "@/lib/types";
export const studyLevels=["N5","N4","N3","N2","N1"] as const;
export type StudyLevel=(typeof studyLevels)[number];
export function studyWords(words:VocabWord[],level:StudyLevel,kind:"favorite"|"weak",query=""){
  const needle=query.trim().toLocaleLowerCase();
  const result=words.filter(w=>w.jlpt===level&&!w.isHidden&&!w.needsReview&&(kind==="favorite"?w.progress.isFavorite:w.progress.timesWrong>0)&&
    (!needle||[w.word,w.reading,w.meaningVi].some(s=>s.toLocaleLowerCase().includes(needle))));
  // Counts reflect prior grades, not a calibrated language proficiency score.
  return result.sort((a,b)=>kind==="favorite"?a.word.localeCompare(b.word,"ja")||a.id.localeCompare(b.id):
    b.progress.timesWrong-a.progress.timesWrong||a.progress.timesCorrect-b.progress.timesCorrect||a.id.localeCompare(b.id));
}
