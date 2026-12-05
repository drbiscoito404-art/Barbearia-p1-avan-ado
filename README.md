# Barber Ninja — edição premium

Site estático com cinco páginas: Início, Cortes, Galeria, Localização e Contatos.

## Como visualizar
Abra `index.html` no navegador. Para publicar, envie todos os arquivos e a pasta `assets` para o repositório GitHub Pages.

## Personalização obrigatória antes de publicar
Edite `assets/config.js`:
- `phoneDisplay`: telefone exibido no site.
- `whatsapp`: telefone real com país + DDD, somente números.
- `instagram` e `instagramUrl`: perfil oficial.
- `address`, `city`, `mapsUrl`: endereço e link real do mapa.
- `hours`: horário de atendimento.

Os dados de endereço e Instagram não estavam disponíveis na referência publicada; por isso, estão sinalizados como campos de configuração. O telefone e os preços foram mantidos conforme o site de referência.

## Conteúdo visual
- `assets/hero-barber.jpg`: recorte da fotografia presente na imagem de referência enviada.
- As fotos da galeria e dos cards de corte usam imagens remotas do Unsplash como material demonstrativo. Troque por fotos autorizadas da barbearia para a versão final.

## Funcionalidades
- Navegação entre cinco páginas responsivas.
- Menu mobile.
- Animações de entrada ao rolar a página.
- Cards de serviço com janela de detalhes e preços.
- Filtros por categoria na página Cortes.
- Galeria com visualização ampliada (lightbox).
- Janela flutuante de contato e links configuráveis de WhatsApp/Instagram.
- Página de localização com botão de rota configurável.
