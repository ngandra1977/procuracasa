# Teste de alojamento na Cloudflare

O projeto de teste chama-se `procuracasa-teste`. Não tem rotas para o domínio principal. O adaptador vinext está em beta. Usar Node 24 e npm ci. O comando npm run build continua reservado ao Next.js.

## Validação local

1. Executar `npm test`, `npm run build:vinext`, `npx tsc --noEmit` e `npm run deploy:vinext -- --dry-run`. O último comando só verifica a configuração.
2. Para testar com dados, usar um projeto Supabase de teste ou um serviço simulado. Colocar SUPABASE_URL, SUPABASE_SECRET_KEY e ADMIN_PASSWORD em .dev.vars local. Manter estes valores fora do Git, das variáveis NEXT_PUBLIC e dos ficheiros estáticos.
3. Executar `npm run start:vinext`. Verificar as cinco línguas, os contactos, a gestão e a atualização do sitemap. O formulário válido envia email real através do Formspree. As alterações na gestão escrevem na base configurada.

## Antes de mudar o domínio

- Autenticar com `npx cf auth login --device --no-browser`. Confirmar a conta e o plano gratuito. Configurar os três segredos no Worker e um namespace KV independente para VINEXT_KV_CACHE. Não reutilizar o namespace de teste em produção.
- Publicar apenas a versão de teste com `npm run deploy:vinext`. As páginas em workers.dev devem devolver X-Robots-Tag noindex. Confirmar no endereço publicado.
- Medir CPU nos pedidos a frio e a quente, erros e operações KV. Verificar formulários, upload e atualização dos imóveis com dados de teste antes de ligar o Supabase real.
- Manter o DNS na Amen durante o teste. Antes de qualquer alteração, guardar todos os registos, incluindo MX, SPF, DKIM, DMARC, CAA e DNSSEC. Verificar os certificados, redirecionamentos, correio e Search Console. Manter o catálogo provisório acessível até validar o domínio.
