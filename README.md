# Canna Entomology — portal científico, versão 2026

Site estático em português, com **nova logomarca fornecida pelo projeto**, design responsivo e 5 páginas independentes. Preparado para GitHub Pages ou hospedagem equivalente.

## Estrutura

- `index.html` — Início, apresentação e destaques da biblioteca.
- `quem-somos.html` — história do projeto iniciado em 2020.
- `servicos.html` — identificação, monitoramento, MIP, controle biológico, formação e apoio técnico.
- `publicacoes.html` — artigos científicos, busca e área para pôsteres.
- `materiais.html` — biblioteca filtrável de PDFs, fichas e leituras.
- `dados.js` — **único arquivo que você precisa editar para adicionar publicações, pôsteres, materiais e contatos**.
- `site.js` — menu responsivo, busca, filtros e exibição dos conteúdos.
- `styles.css` — identidade visual em verde-petróleo, turquesa e branco.
- `assets/` — logomarca nova e recortes de registros visuais enviados na conversa.
- `pdfs/` — PDFs publicados. Contém uma ficha original de monitoramento como exemplo.

## Atualizar o site no GitHub, sem programar

### Novo artigo
Abra `dados.js`, encontre `publicacoes: [` e adicione um objeto do mesmo formato dos existentes. Use o **DOI verificável** na propriedade `url`. A seção da página renderiza automaticamente os novos itens.

### Novo pôster
1. Coloque seu pôster (PDF de sua autoria ou com autorização de distribuição) dentro de `pdfs/`.
2. Em `dados.js`, encontre `posteres: [ ... ]` e cadastre, por exemplo:

```js
{ titulo: 'Título do pôster', evento: 'Congresso', ano: 2027,
  autores: 'Nome dos autores', url: 'pdfs/poster-congresso.pdf' }
```

### Novo PDF ou material
1. Coloque o PDF autorizado dentro da pasta `pdfs/`.
2. Em `dados.js`, na lista `materiais`, adicione um objeto como o exemplo comentado no fim da lista. Categorias disponíveis: `fichas`, `artigos`, `guias`.
3. Salve o arquivo (Commit changes). A biblioteca atualizará após a nova publicação.

> Atenção: não hospede PDFs comerciais/restritos sem licença ou permissão. Para artigos publicados, prefira disponibilizar o link DOI da revista, em vez de copiar o PDF.

### Contatos
No início de `dados.js`, revise `contatos.instagram`. A URL `https://www.instagram.com/canna_entomology/` foi preenchida **a partir do nome sugerido pelo material visual do perfil**; confira antes de publicar. Informe `contatos.email` somente se quiser deixar o e-mail publicamente visível. Contatos vazios somem do site.

## Publicação no GitHub Pages

Repositório da Canna Entomology: **https://github.com/leonardofrancesccc/canna-entomology**. Os arquivos desta pasta compõem a versão inicial do portal.

1. No repositório `leonardofrancesccc/canna-entomology`, entre em **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch** → **main** → **/ (root)** → **Save**.
3. Após o GitHub indicar publicação bem-sucedida, acesse: **https://leonardofrancesccc.github.io/canna-entomology/**.
4. Para atualizar os conteúdos, edite `dados.js`, envie os novos PDFs a `pdfs/` (com direitos de publicação) e faça o commit.
5. Se desejar alterar o projeto pelo ChatGPT, mantenha o repositório autorizado na integração GitHub.

O GitHub Pages é adequado a este portal científico/informativo estático. Os termos do serviço restringem sites dedicados principalmente a facilitar transações comerciais. Este pacote não inclui checkout, venda, pagamentos, formulário de contratação ou coleta de dados sensíveis.

## Qualidade e limites

- As duas publicações científicas apresentadas em `publicacoes` possuem DOI confirmado. Elas integram uma **curadoria de literatura brasileira**, não uma alegação de autoria da Canna Entomology.
- A área de apresentações contém o resumo publicado nos anais do VII Simpósio Internacional de Entomologia (2023, p. 58) e um registro institucional do SIA/UFV 2026 (nº 24131). O documento de 2023 é um resumo em anais, não uma reprodução do pôster original; os metadados do registro UFV 2026 ainda exigem conferência no site da instituição.
- Não contém formulários ou backend, não recebe documentos de pacientes e não coleta dados de saúde.
- O símbolo usado no site é a imagem enviada pelo usuário em 27/12/2026; não foi redesenhado.
- As miniaturas de campo foram extraídas do registro visual da página enviado pelo usuário; se for necessário creditá-las individualmente, substitua pelos arquivos fotográficos originais.
- O website não possui analytics ou cookies de publicidade.

## Testar localmente

Abra `index.html` diretamente no navegador ou execute um servidor HTTP na pasta:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`. É possível navegar entre todas as páginas, buscar artigos, filtrar materiais e abrir o PDF demonstrativo sem necessidade de compilação.

### Atualização de apresentações (dezembro de 2026)
- **2023, VII Simpósio Internacional de Entomologia:** resumo de Leonardo S. Francesco e colaboradores, extraído da página 95 de anais fornecidos pelo autor (página impressa 58). Arquivo: `pdfs/resumo-simposio-entomologia-2023.pdf`.
- **2026, SIA/UFV:** link do registro nº 24131: https://www3.dti.ufv.br/sia/vicosa/2026/trabalhos/24131. O título e os autores não foram transcritos porque a página específica não pôde ser consultada pela ferramenta de verificação; revisar após abertura do registro.
