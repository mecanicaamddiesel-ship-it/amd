const phone = "5541999579498";
export const site = {
  name: "A.M.D Diesel",
  descriptor: "Mecânica Diesel Móvel",
  phoneDisplay: "(41) 99957-9498",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || phone,
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.seudominio.com.br").replace(/\/$/, ""),
  description: "Mecânica diesel móvel em Curitiba e região. Manutenção de caminhões e máquinas pesadas diretamente no local do cliente. Solicite seu orçamento.",
  regions: ["Curitiba", "Pinhais", "Piraquara", "São José dos Pinhais", "Araucária", "Colombo", "Fazenda Rio Grande", "Campo Largo", "Cidade Industrial de Curitiba (CIC)", "Sítio Cercado"],
  services: [
    { title: "Mecânica diesel móvel", text: "Atendimento mecânico diretamente onde seu equipamento está.", icon: "truck" },
    { title: "Manutenção de caminhões", text: "Cuidados e reparos para manter sua operação em movimento.", icon: "container" },
    { title: "Máquinas pesadas", text: "Suporte mecânico para equipamentos de trabalho pesado.", icon: "construction" },
    { title: "Diagnóstico de falhas", text: "Avaliação técnica para identificar a origem do problema.", icon: "scan" },
    { title: "Preventiva e corretiva", text: "Manutenção planejada ou atendimento diante de falhas.", icon: "settings" },
    { title: "Motores diesel", text: "Reparação e manutenção de motores a diesel.", icon: "cog" },
    { title: "Mecânica de escavadeiras", text: "Atendimento mecânico para escavadeiras e equipamentos similares.", icon: "shovel" },
    { title: "Atendimento no local", text: "Mais praticidade: a equipe vai até o local combinado.", icon: "map-pin" }
  ]
} as const;
export function whatsappLink(message = "Olá! Gostaria de solicitar um orçamento para atendimento mecânico diesel.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}