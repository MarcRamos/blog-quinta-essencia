# Blog La Quinta Essència — El Árbol de las Flores Negras

Blog del desenvolupament del joc de taula *La Quinta Essència*, inspirat en la trilogia *El Árbol de las Flores Negras*.

- **Domini previst:** `jocs.elmarklarfacoses.es`
- **Stack:** lloc estàtic generat amb [Eleventy (11ty)](https://www.11ty.dev/), desplegable a AWS Amplify.

## Desenvolupament

```bash
npm install
npm run serve   # servidor local amb recàrrega
npm run build   # genera _site/
```

## Estructura

- `articles/` — entrades del blog en Markdown (front matter: `title`, `date`, `category`, `blog: essencia`)
- `templates/` — plantilles Nunjucks/HTML
- `index.html` — portada del blog
- `blog/essencia/` — còpia de la portada a la ruta històrica
- `assets/` — CSS, JS i imatges
- `_data/` — dades de suport per a la generació
- `eleventy.config.js` — configuració d'Eleventy
- `amplify.yml` — configuració de build per a AWS Amplify

## Nova entrada

Crea un fitxer `.md` a `articles/` amb:

```md
---
title: "Títol"
date: 2026-12-01
category: "Creació, Procés"
blog: essencia
---

Contingut...
```
