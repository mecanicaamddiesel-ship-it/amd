# A.M.D Diesel — Landing page

Landing page institucional para mecânica diesel móvel em Curitiba e região metropolitana.

## Stack
- Next.js 14 / React 18 / TypeScript
- Tailwind CSS
- Framer Motion
- Three.js + React Three Fiber + Drei (hero decorativo, carregado sob demanda)
- Lucide React

## Desenvolvimento
```bash
npm install
npm run dev
```

## Publicação na Vercel
Importe o repositório na Vercel e configure:
- `NEXT_PUBLIC_SITE_URL`: URL pública definitiva (sem barra final).
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp em formato internacional, somente dígitos. O valor padrão corresponde ao telefone comercial exibido no material fornecido.

O build usa `npm run build`.

## Dados comerciais
Edite `lib/site.ts` para atualizar telefone, cobertura, serviços e descrição. A lista de regiões pode ser ajustada no array `regions`. Serviços estão apresentados como frentes de atuação sujeitas à confirmação operacional.

## Conteúdo visual
O arquivo enviado como referência é uma captura do Perfil da Empresa no Google, não um logotipo. Por isso, o site utiliza um wordmark tipográfico A.M.D Diesel em vez de inventar uma marca gráfica. As fotografias são ilustrativas e devem ser substituídas por imagens reais da empresa.

## Formulário
O formulário não persiste dados: valida os campos no navegador e prepara uma mensagem no WhatsApp. O usuário conclui o envio no próprio WhatsApp.

## SEO e dados estruturados
Metadata, canonical configurável, Open Graph, sitemap, robots e JSON-LD AutoRepair estão implementados. O JSON-LD informa área de atendimento, telefone e serviços, sem endereço físico fictício. Atualize o domínio em `NEXT_PUBLIC_SITE_URL` antes de publicar.

## Observação
A captura fornecida informa que o perfil comercial não está visível publicamente e solicita verificação. A landing page é independente do status do Perfil da Empresa; conclua a verificação diretamente no Google para tornar aquele perfil público.