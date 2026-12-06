// Reviewed fixed N1 workbook compounds. Not a general-purpose dictionary.
// IDs, spellings, readings and levels checked against the production jp_vocab.
type Target = { id: string; word: string; reading: string; jlpt: string };
const targets = {
  life: {id:'7845c17d-c00a-49da-b7da-9556e15c99b8',word:'生活',reading:'せいかつ',jlpt:'N5'},
  info: {id:'8ed9b627-6c5b-4a90-a4da-a85c424042e2',word:'情報',reading:'じょうほう',jlpt:'N4'},
  support: {id:'3291476a-d5ef-5faa-9f75-e633308e312f',word:'支援',reading:'しえん',jlpt:'N1'},
  supplies: {id:'031d7647-b45a-f075-2ede-fcb9de606d97',word:'物資',reading:'ぶっし',jlpt:'N2'},
  venue: {id:'1339cf4d-5bb5-4aa9-9628-ab3841626b22',word:'会場',reading:'かいじょう',jlpt:'N4'},
  reception: {id:'e9c9febf-a065-4f8e-bcb8-f4d46b65b720',word:'受付',reading:'うけつけ',jlpt:'N5'},
  report: {id:'f29d911c-7e72-5e6f-9be5-a8ce0d329329',word:'報告',reading:'ほうこく',jlpt:'N3'},
} satisfies Record<string,Target>;
const rules = [
  {surface:'生活情報',reading:'せいかつじょうほう',meaning:'Thông tin cần thiết cho đời sống, sinh hoạt.',pattern:/生活情報(?=にも需要)/gu,related:[targets.life,targets.info]},
  {surface:'支援物資',reading:'しえんぶっし',meaning:'Vật tư, hàng hóa dùng để hỗ trợ người cần giúp đỡ.',pattern:/支援物資(?=が届|の配送|の量)/gu,related:[targets.support,targets.supplies]},
  {surface:'会場費',reading:'かいじょうひ',meaning:'Chi phí thuê hoặc sử dụng địa điểm tổ chức.',pattern:/会場費(?=と印刷費|など選択)/gu,related:[targets.venue]},
  {surface:'仮受付',reading:'かりうけつけ',meaning:'Việc tiếp nhận tạm thời khi chưa thể tiếp nhận chính thức.',pattern:/仮受付(?=を復旧後|の手順|をオンライン)/gu,related:[targets.reception]},
  {surface:'全件',reading:'ぜんけん',meaning:'Toàn bộ các trường hợp hoặc hồ sơ cần kiểm tra.',pattern:/全件(?=を再調査|を照合|を調べ直す)/gu,related:[]},
  {surface:'ご報告',reading:'ごほうこく',meaning:'Báo cáo hoặc thông báo một cách kính trọng với người tiếp nhận.',pattern:/ご報告(?=に伺|かたがた)/gu,related:[targets.report]},
] as const;
export function reviewedN1CompoundTokens(text:string) {
  return rules.flatMap(rule=>Array.from(text.matchAll(rule.pattern),m=>({surface:rule.surface,reading:rule.reading,start:m.index!})));
}
function reviewedRule(text:string,surface:string,start:number,reading:string) {
  return rules.find(rule=>rule.surface===surface&&rule.reading===reading&&Array.from(text.matchAll(rule.pattern)).some(m=>m.index===start));
}
export function reviewedN1CompoundMeaning(text:string,surface:string,start:number,reading:string):string|undefined {
  return reviewedRule(text,surface,start,reading)?.meaning;
}
type LookupWord={id:string;word:string;reading?:string;jlpt?:string;isHidden?:boolean;needsReview?:boolean;meaningVi?:string;partOfSpeech?:string};
export function reviewedN1RelatedWords<T extends LookupWord>(text:string,surface:string,start:number,reading:string,level:string|undefined,bases:ReadonlyMap<string,T[]>):T[] {
  if(level!=='N1')return [];
  const rule=reviewedRule(text,surface,start,reading);
  if(!rule)return [];
  return rule.related.flatMap(target=>(bases.get(target.word)??[]).filter(w=>w.id===target.id&&w.word===target.word&&w.reading===target.reading&&w.jlpt===target.jlpt&&!w.isHidden&&!w.needsReview&&Boolean(w.meaningVi?.trim())&&w.partOfSpeech!=='particle'));
}
