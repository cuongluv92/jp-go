export const radicalPrintSizes=[5,10,15,20] as const;
export type RadicalPrintSize=typeof radicalPrintSizes[number];
export type RadicalPrintSettings={perPage:RadicalPrintSize;copies:1|6|8|10;trace:0|1|2|3;colors:boolean;numbers:boolean};
export const radicalPrintDefaults:RadicalPrintSettings={perPage:10,copies:6,trace:2,colors:true,numbers:true};
export function radicalPrintPages<T>(rows:readonly T[],perPage:RadicalPrintSize){return Array.from({length:Math.ceil(rows.length/perPage)},(_,i)=>rows.slice(i*perPage,(i+1)*perPage));}
export function radicalPrintDensity(length:number):RadicalPrintSize{return length<=5?5:length<=10?10:length<=15?15:20;}
export function radicalPrintCellCount(length:number,copies:RadicalPrintSettings["copies"]){return copies*(radicalPrintDensity(length)===5?2:1);}
export type RadicalPrintScope="visible"|"batch"|"all";
export function radicalPrintSelection<T>(rows:readonly T[],page:number,scope:RadicalPrintScope,perPage:RadicalPrintSize,visibleSize=10){const size=Math.max(1,Math.floor(visibleSize));const start=Math.max(0,page)*size;return scope==="all"?rows:rows.slice(start,start+(scope==="visible"?size:perPage));}

