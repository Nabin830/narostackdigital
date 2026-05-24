export function money(amount:number){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(amount)}
export function slugify(text:string){return text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')}
