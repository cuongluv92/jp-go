export const foundationEntries={radicals:"/foundations?section=radicals",pairs:"/foundations?section=pair-workshop",mouth:"/foundations?section=mouth"} as const;
export function foundationEntry(value:string|null):"radicals"|"pair-workshop"|"mouth"|null{return value==="radicals"||value==="pair-workshop"||value==="mouth"?value:null;}
