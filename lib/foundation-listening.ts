export type ListeningPair={a:string;b:string;aVi:string;bVi:string;tip:string};
export const listeningPairs:ListeningPair[]=[
 {a:"きて",b:"きって",aVi:"Đến (来て)",bVi:"Tem thư (切手)",tip:"っ giữ một mora trước t."},
 {a:"おばさん",b:"おばあさん",aVi:"Cô/dì",bVi:"Bà cụ",tip:"Âm あ dài thêm một mora."},
 {a:"おじさん",b:"おじいさん",aVi:"Chú/bác",bVi:"Ông cụ",tip:"Âm い dài thêm một mora."},
 {a:"びょういん",b:"びよういん",aVi:"Bệnh viện",bVi:"Tiệm tóc",tip:"びょ là âm ghép; びよ là hai mora."},
 {a:"つき",b:"すき",aVi:"Mặt trăng",bVi:"Thích",tip:"つ có phụ âm [ts], す có [s]."},
 {a:"ひる",b:"しる",aVi:"Buổi trưa",bVi:"Biết",tip:"Vị trí lưỡi và luồng hơi khác nhau ở ひ và し."},
 {a:"さか",b:"さっか",aVi:"Dốc",bVi:"Tác giả",tip:"っ giữ một mora trước k."},
 {a:"ゆき",b:"ゆうき",aVi:"Tuyết",bVi:"Dũng khí",tip:"う biểu thị kéo dài âm ゆ."},
 {a:"かこ",b:"かっこ",aVi:"Quá khứ",bVi:"Dấu ngoặc",tip:"Âm ngắt làm từ dài thêm một mora."},
 {a:"きゃく",b:"きやく",aVi:"Khách",bVi:"Quy ước/quy định",tip:"きゃ khác chuỗi き・や."},
];
export function makeListeningRound(random:()=>number=Math.random){return listeningPairs.map((pair,index)=>({pair,id:index,target:(random()<0.5?0:1) as 0|1}));}
