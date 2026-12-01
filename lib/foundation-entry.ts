export const foundationEntries={radicals:"/foundations?section=radicals",pairs:"/foundations?section=pair-workshop"} as const;
export function foundationEntry(value:string|null):"radicals"|"pair-workshop"|null{return value==="radicals"||value==="pair-workshop"?value:null;}
