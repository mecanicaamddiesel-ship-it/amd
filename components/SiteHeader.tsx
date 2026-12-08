"use client";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
const links = [{label:"Início",href:"#inicio"},{label:"Sobre",href:"#sobre"},{label:"Serviços",href:"#servicos"},{label:"Regiões atendidas",href:"#regioes"},{label:"Contato",href:"#contato"}];
export default function SiteHeader(){
 const [scrolled,setScrolled]=useState(false),[open,setOpen]=useState(false);
 useEffect(()=>{const fn=()=>setScrolled(window.scrollY>24);fn();window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
 return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled?"glass border-b border-white/10":"bg-gradient-to-b from-black/70 to-transparent"}`}>
  <div className="container flex h-[78px] items-center justify-between">
   <a href="#inicio" className="flex items-center gap-3" aria-label="A.M.D Diesel, início"><span className="grid h-10 w-10 place-items-center border border-gold text-gold font-black text-lg">A.</span><span className="leading-none"><b className="block text-[18px] tracking-[.12em]">A.M.D <span className="text-gold">DIESEL</span></b><small className="mt-1 block text-[8px] tracking-[.24em] text-white/55">MECÂNICA MÓVEL</small></span></a>
   <nav className="hidden items-center gap-7 lg:flex">{links.map(l=><a key={l.href} href={l.href} className="text-[11px] font-bold uppercase tracking-[.08em] text-white/70 transition hover:text-gold">{l.label}</a>)}</nav>
   <a href={whatsappLink()} target="_blank" rel="noreferrer" className="gold-button hidden !px-4 !py-3 sm:inline-flex">Solicitar orçamento <ArrowUpRight size={15}/></a>
   <button className="text-white lg:hidden" aria-label={open?"Fechar menu":"Abrir menu"} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
  {open&&<nav className="glass border-t border-white/10 px-6 py-5 lg:hidden">{links.map(l=><a onClick={()=>setOpen(false)} key={l.href} href={l.href} className="block border-b border-white/10 py-3 text-xs font-bold uppercase tracking-widest">{l.label}</a>)}<a className="mt-4 inline-flex text-gold text-xs font-bold" href={whatsappLink()}>{site.phoneDisplay}</a></nav>}
 </header>
}