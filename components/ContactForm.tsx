"use client";
import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/site";
export default function ContactForm(){
 const [sent,setSent]=useState(false);
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const d=new FormData(e.currentTarget);const message=`Olá! Gostaria de solicitar um orçamento.\nNome: ${d.get("name")}\nEquipamento: ${d.get("equipment")}\nLocal: ${d.get("location")||"A combinar"}\nProblema: ${d.get("problem")}`;window.open(whatsappLink(message),"_blank","noopener,noreferrer");setSent(true)}
 return <form onSubmit={submit} className="space-y-5">
  <div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor="name">Seu nome</label><input id="name" name="name" autoComplete="name" placeholder="Como podemos chamar você?" required/></div><div><label htmlFor="equipment">Veículo ou equipamento</label><input id="equipment" name="equipment" placeholder="Ex.: caminhão, escavadeira..." required/></div></div>
  <div><label htmlFor="location">Cidade / local do atendimento</label><input id="location" name="location" placeholder="Informe onde está o equipamento"/></div>
  <div><label htmlFor="problem">Conte um pouco sobre o problema</label><textarea id="problem" name="problem" rows={4} placeholder="Descreva a falha ou serviço necessário..." required/></div>
  <button className="gold-button w-full" type="submit">Enviar solicitação pelo WhatsApp <ArrowUpRight size={16}/></button>
  {sent&&<p role="status" className="flex items-center gap-2 text-xs text-gold"><CheckCircle2 size={15}/> Sua solicitação foi preparada. Conclua o envio na conversa do WhatsApp.</p>}
  <p className="text-[10px] leading-relaxed text-white/40">Ao continuar, você será direcionado ao WhatsApp. Nenhum dado é armazenado neste site.</p>
 </form>
}