PH MULTIMARCAS — COMO EXECUTAR

1. Extraia a pasta ph_multimarcas.zip.
2. Abra a pasta no Visual Studio Code.
3. Abra o arquivo index.html no navegador.

OPÇÃO RECOMENDADA:
Instale a extensão "Live Server" no VS Code. Clique com o botão direito em index.html e escolha "Open with Live Server".

PERSONALIZAÇÃO OBRIGATÓRIA ANTES DE PUBLICAR
Abra script.js e altere:
- WHATSAPP_NUMBER: substitua 5500000000000 pelo número real da loja, com código do país + DDD + número, somente dígitos.
- ADMIN_PASSWORD: troque a senha inicial ph2026 por uma senha exclusiva.

PAINEL ADMINISTRATIVO
- Na parte inferior do site, clique em "Acesso administrativo".
- Senha inicial: ph2026 (altere antes de publicar).
- É possível cadastrar, editar e excluir veículos.
- Os dados são salvos no localStorage do navegador usado para administrar.

IMPORTANTE SOBRE O PAINEL
Este projeto é uma versão inicial front-end. O catálogo e a senha ficam no navegador (localStorage e JavaScript), portanto não é um painel seguro para uso público com vários funcionários ou dispositivos. Para produção, conecte um backend com autenticação e banco de dados (por exemplo, Supabase/Firebase). Não publique a senha padrão.

IMAGENS
As imagens de demonstração usam URLs externas do Unsplash. Para seus anúncios, use fotos próprias ou imagens autorizadas e informe a URL no cadastro do veículo.

FINANCIAMENTO
A calculadora usa uma fórmula de parcelas fixas com taxa mensal informada pelo visitante. É apenas uma estimativa, sem tarifas, seguros, impostos ou análise de crédito. A aprovação e as condições dependem da instituição financeira.
