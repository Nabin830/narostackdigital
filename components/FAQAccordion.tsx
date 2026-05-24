'use client';
import {useState} from 'react';
export default function FAQAccordion({items}:{items:string[][]}){const[open,setOpen]=useState<number|null>(0);return <div className="mx-auto max-w-3xl space-y-3">{items.map(([q,a],i)=><div className="rounded-xl border bg-white" key={q}><button className="flex w-full justify-between p-4 text-left font-semibold" onClick={()=>setOpen(open===i?null:i)}>{q}<span>{open===i?'−':'+'}</span></button>{open===i&&<p className="px-4 pb-4 text-slate-600">{a}</p>}</div>)}</div>}
