// Reviewed N1 context-cloze alternatives. Never use a viable alternative as a wrong choice.
// DB example UUIDs are recorded in the V33 evidence; VocabExample drops the UUID at mapping.
// Match exact vocab ID, cloze text and stored answer; no global spelling normalization.
type Word = {id:string; jlpt:string};
type Example = {vocabId:string; clozeJp:string; answer:string};
const rows: ReadonlyArray<readonly [string,string,string,string]> = [
  ["266ddfff-853c-55fa-98fc-2b61b6e3c55d","将来を_____ほどの決断には、十分な覚悟が必要だ。","賭ける","懸ける"],
  ["fa81c855-8c11-55c4-9f81-ebcb70ae6491","規則の枠から少し_____発想が、新しい価値を生むこともある。","はみ出る","はみ出す"],
  ["fa81c855-8c11-55c4-9f81-ebcb70ae6491","荷物が棚から_____るよ。","はみ出して","はみ出て"],
  ["fa81c855-8c11-55c4-9f81-ebcb70ae6491","製品がパレットから_____よう、積み方を標準化した。","はみ出さない","はみ出ない"],
  ["30a7373d-5394-5e8b-9db4-ce0decff004d","一つの分野を_____には、長い時間と地道な努力が必要だ。","究める","極める"],
  ["30a7373d-5394-5e8b-9db4-ce0decff004d","せっかくなら、この趣味をとことん_____な。","極めたい","究めたい"],
  ["4cfabbb7-4b82-568d-87fd-b41894086141","障害を_____力だけでなく、避ける判断も重要だ。","飛び越える","飛び越す"],
  ["4cfabbb7-4b82-568d-87fd-b41894086141","犬が低い柵を勢いよく_____よ。","飛び越した","飛び越えた"],
  ["4cfabbb7-4b82-568d-87fd-b41894086141","作業区域の配管を_____よう、専用通路を設けた。","飛び越えない","飛び越さない"],
  ["266ddfff-853c-55fa-98fc-2b61b6e3c55d","新規事業に会社の信用を_____以上、経営陣はリスクを慎重に検討した。","懸ける","賭ける"],
];
export function isN1ClozeAlternative(word:Word, example:Example, candidate:string):boolean {
  if (word.jlpt!=="N1") return false;
  const row=rows.find(r=>r[0]===word.id&&r[0]===example.vocabId&&r[1]===example.clozeJp&&r[2]===example.answer);
  return row?.[3]===candidate.trim();
}
