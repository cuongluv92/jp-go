// Experimental, bounded single-character geometry matching; not OCR or calibrated scoring.
import type {SheetStrokeData} from "./kanji-sheet-strokes";
export type InkPoint={x:number;y:number};
export type InkStroke=readonly InkPoint[];
export type InkDrawing=readonly InkStroke[];
export const matchLimit=24;
const distance=(a:InkPoint,b:InkPoint)=>Math.hypot(a.x-b.x,a.y-b.y);
function resample(stroke:InkStroke,count=12):InkPoint[]{
 if(!stroke.length)return [];
 const lengths=[0];for(let i=1;i<stroke.length;i++)lengths.push(lengths[i-1]+distance(stroke[i-1],stroke[i]));
 const total=lengths.at(-1)!;if(total<1e-8)return Array.from({length:count},()=>stroke[0]);
 let j=1;return Array.from({length:count},(_,i)=>{const t=total*i/(count-1);while(j<lengths.length-1&&lengths[j]<t)j++;const a=stroke[j-1],b=stroke[j],ratio=(t-lengths[j-1])/Math.max(1e-8,lengths[j]-lengths[j-1]);return {x:a.x+(b.x-a.x)*ratio,y:a.y+(b.y-a.y)*ratio};});
}
export function normalizeInk(drawing:InkDrawing):InkPoint[][]{
 if(!drawing.length||drawing.length>64||drawing.some(s=>!s.length||s.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y))))return [];
 const samples=drawing.map(s=>resample(s)),all=samples.flat();
 const minX=Math.min(...all.map(p=>p.x)),maxX=Math.max(...all.map(p=>p.x)),minY=Math.min(...all.map(p=>p.y)),maxY=Math.max(...all.map(p=>p.y)),scale=Math.max(maxX-minX,maxY-minY);
 if(scale<1e-6)return [];
 return samples.map(s=>s.map(p=>({x:(p.x-(minX+maxX)/2)/scale,y:(p.y-(minY+maxY)/2)/scale})));
}
function cloud(strokes:InkPoint[][]){const points=strokes.flat(),step=Math.max(1,Math.ceil(points.length/192));return points.filter((_,i)=>i%step===0);}
function nearest(a:InkPoint[],b:InkPoint[]){return a.reduce((sum,p)=>{let best=Infinity;for(const q of b){const x=p.x-q.x,y=p.y-q.y;best=Math.min(best,x*x+y*y);}return sum+Math.sqrt(best);},0)/a.length;}
export function inkDistance(input:InkDrawing,model:InkDrawing):number|null{
 const a=normalizeInk(input),b=normalizeInk(model);if(!a.length||!b.length)return null;
 const ac=cloud(a),bc=cloud(b),shape=(nearest(ac,bc)+nearest(bc,ac))/2;
 const countPenalty=Math.min(.35,Math.abs(a.length-b.length)*.055);
 const order=a.length===b.length?a.reduce((sum,s,i)=>sum+s.reduce((n,p,j)=>n+distance(p,b[i][j]),0)/s.length,0)/a.length:0;
 return shape+countPenalty+.18*order;
}
export function rankInk(input:InkDrawing,models:readonly {glyph:string;drawing:InkDrawing}[]){
 if(models.length>matchLimit)return [];
 return models.flatMap(m=>{const distance=inkDistance(input,m.drawing);return distance===null?[]:[{glyph:m.glyph,distance}];}).sort((a,b)=>a.distance-b.distance||a.glyph.localeCompare(b.glyph,"ja"));
}
// Browser computes geometry from already validated path strings, not arbitrary source SVG.
export function sampleStrokeModel(data:SheetStrokeData):InkPoint[][]{
 const ns="http://www.w3.org/2000/svg";
 if(typeof document==="undefined")throw Error("SVG unavailable");
 const svg=document.createElementNS(ns,"svg");svg.setAttribute("width","0");svg.setAttribute("height","0");svg.setAttribute("aria-hidden","true");svg.style.position="absolute";svg.style.pointerEvents="none";document.body.appendChild(svg);
 try{return data.paths.map(d=>{const path=document.createElementNS(ns,"path");path.setAttribute("d",d);svg.appendChild(path);const len=path.getTotalLength();if(!Number.isFinite(len)||len<0)throw Error("Invalid geometry");const count=Math.max(2,Math.min(48,Math.ceil(len/2)+1));return Array.from({length:count},(_,i)=>{const p=path.getPointAtLength(len*i/(count-1));return {x:p.x,y:p.y};});});}finally{svg.remove();}
}
