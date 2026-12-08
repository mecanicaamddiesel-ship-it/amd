"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Truck, Container, Construction, ScanSearch, Settings, Cog, Shovel, MapPin, ChevronDown, Wrench, Gauge } from "lucide-react";
import { useState } from "react";
const icons:Record<string,React.ElementType>={truck:Truck,container:Container,construction:Construction,scan:ScanSearch,settings:Settings,cog:Cog,shovel:Shovel,"map-pin":MapPin};
export function FadeIn({children,delay=0}:{children:React.ReactNode;delay?:number}){
 const reduce=useReducedMotion();
 return <motion.div initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
export function ServiceCard({service,index}:{service:{title:string;text:string;icon:string};index:number}){
 const Icon=icons[service.icon]||Wrench;
 return <FadeIn delay={(index%4)*.06}><motion.article whileHover={{y:-7,rotateX:2,rotateY:-2}} transition={{type:"spring",stiffness:240,damping:20}} className="service-card group min-h-[245px] p-6"><div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center border border-gold/40 text-gold transition group-hover:bg-gold group-hover:text-black"><Icon size={20}/></span><span className="text-[10px] tracking-widest text-white/25">0{index+1}</span></div><h3 className="mt-9 text-sm font-black uppercase tracking-wide">{service.title}</h3><p className="mt-3 text-xs leading-6 text-white/45">{service.text}</p><div className="mt-5 h-px w-8 bg-gold transition-all group-hover:w-full"/></motion.article></FadeIn>;
}
export function GalleryCard({photo,index}:{photo:{src:string;title:string;tag:string};index:number}){
 return <FadeIn delay={index*.06}><div className="group relative h-[280px] overflow-hidden bg-[#191919]"><img src={`https://images.unsplash.com/${photo.src}?auto=format&fit=crop&w=700&q=80`} alt={`${photo.title} — ${photo.tag.toLowerCase()}`} loading="lazy" className="h-full w-full object-cover opacity-65 grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"/><div className="photo-overlay absolute inset-0"/><div className="absolute bottom-5 left-5"><span className="text-[8px] font-bold uppercase tracking-widest text-gold">{photo.tag}</span><h3 className="mt-2 text-sm font-black uppercase">{photo.title}</h3></div></div></FadeIn>;
}
export function FaqList({items}:{items:{q:string;a:string}[]}){
 const [active,setActive]=useState<number|null>(0);
 return <div className="border-t border-white/15">{items.map((item,i)=><div key={item.q} className="border-b border-white/15"><button aria-expanded={active===i} onClick={()=>setActive(active===i?null:i)} className="flex w-full items-center justify-between gap-6 py-6 text-left"><span className="text-sm font-bold sm:text-base">{item.q}</span><ChevronDown size={18} className={`shrink-0 text-gold transition ${active===i?"rotate-180":""}`}/></button>{active===i&&<motion.p initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-white/50">{item.a}</motion.p>}</div>)}</div>;
}