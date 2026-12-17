# LP Marmoreal Marmoraria (Natal/RN) · QH4 Growth

## Contexto
Cliente Low Ticket Stones (contrato de 08/12/2026). Objetivo: sair do verde Ubatuba, vender material de maior valor e atender Zona Sul de Natal e casas de praia. Contato: Ronaldo. Ads levam ao WhatsApp (84) 99665-3779.

## Visual
Layout, tipografia (Poppins e Inter) e neutros (#2A2926, #FFFCF5, #F1EEE7) seguem a referência granittosmarmo.com.br. Do manual da Marmoreal ficaram os logos e favicons.

## Fotos
Só fotos e vídeo da própria Marmoreal, sem banco de imagens. Para pôr uma cozinha no cartão Bancadas, salve em `assets/img/banco/` e informe o caminho em `COZINHA` (assets/js/main.js). O hero pede uma foto horizontal grande (a atual tem 1080px de largura).

## Headline
Parte do título de anúncio da apresentação de estratégia, que ainda depende de aprovação.

## Trocar antes de subir
- [ ] Domínio: ainda não existe. Rode `sh definir-dominio.sh seudominio.com.br` antes de subir (canonical, Open Graph, sitemap e robots usam `DOMINIO-DA-MARMOREAL`)
- [ ] GTM, Pixel e conversão nos comentários `[QH4 SLOT 1-3]`
- [ ] Eventos no dataLayer: whatsapp_click, material_view, form_start, generate_lead

## Confirmar com o cliente
- [ ] Trabalha de fato com mármore, quartzito, quartzo e porcelanato (o briefing lista como termos de busca e o dia a dia é verde Ubatuba)
- [ ] Os textos sobre cada material, a medição e a instalação
- [ ] Se a mesa escura da foto da área gourmet é verde Ubatuba (o cliente não quer mostrar)
- [ ] Tempo de mercado diverge (briefing: 2 anos; onboarding: 1 ano e meio). Não foi citado
- [ ] Endereço: o do briefing é o de cadastro do domínio, por isso não foi publicado

## Estrutura
index.html, obrigado.html, 404.html, assets/{css,js,img,video}, robots.txt, sitemap.xml, site.webmanifest, .htaccess. HTML/CSS/JS puro, sem build. O formulário não usa Apps Script: monta a mensagem, abre o WhatsApp e leva à página de obrigado. Vídeo: trechos do reel do cliente, sem áudio e sem as legendas.

## Checklist
- [x] SEO (title, description, JSON-LD LocalBusiness e FAQPage)
- [x] Open Graph e Twitter Card
- [x] sitemap.xml, robots.txt, .htaccess
- [x] Página de obrigado e 404
- [x] Botão flutuante de WhatsApp e rodapé QH4

## Publicar na Hostinger
1. Defina o domínio (comando acima).
2. hPanel > Sites > Gerenciador de arquivos > public_html: envie o `lp-marmoreal-hostinger.zip` e extraia ali (os arquivos ficam direto na raiz). Ou use hPanel > Git, apontando para o repositório, branch `main`, pasta vazia (public_html).
3. Ative o SSL do domínio. O `.htaccess` já força HTTPS, trata o 404 e define cache e compressão.
