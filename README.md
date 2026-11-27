# Daniel Neri · Portfólio

Portfólio bilíngue de produtos, trabalhos freelance e estudos de engenharia. Cada projeto combina contexto, decisões técnicas e, quando disponível, uma demonstração da interface.

![Página de projetos do portfólio em produção.](docs/preview.webp)

<sub>Página de projetos do portfólio em produção.</sub>

[Português](https://www.danielneri.pro/pt) · [English](https://www.danielneri.pro/en) · [Ver os projetos](https://www.danielneri.pro/pt/work)

## O que você encontra

- **Produtos em destaque:** Vettano, ZapyFlow, Kalevo e Infinity Boost.
- **Projetos freelance:** aplicações e sites com contexto, escopo e tecnologias utilizadas.
- **Demonstrações:** vídeos com áudio em português e legendas selecionáveis em português e inglês.

## Organização

| Área | Código |
| --- | --- |
| Rotas e metadados por idioma | [src/app/[locale]](src/app/%5Blocale%5D/) |
| Catálogo de projetos | [project-data.ts](src/components/project-data.ts) |
| Vídeo e faixas de legenda | [ProjectFilm.tsx](src/components/ProjectFilm.tsx) e [public/films](public/films/) |
| Capas e imagens | [public/media](public/media/) |

## Executar localmente

~~~sh
npm ci
npm run dev
npm run typecheck
npm run build
~~~

Abra [localhost:3000/pt](http://localhost:3000/pt) ou troque para [/en](http://localhost:3000/en). A aplicação usa Next.js, React e TypeScript.

## Créditos e licença

A base partiu de um portfólio Next.js com Once UI. A identidade atual, o catálogo e as demonstrações ficam nesta versão. Consulte a [licença do repositório](LICENSE).
