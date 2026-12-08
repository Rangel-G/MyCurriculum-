# MyCurriculum-

Site de currículo pessoal de **João Vitor Rangel de Godoy**, construído com Angular e Angular Material.

Página única com sidebar de navegação e seções de sobre, experiência, formação, projetos, habilidades e contato. Todos os dados do currículo ficam em `src/app/curriculum.data.ts` — para atualizar o site, edite só esse arquivo.

## Stack

- [Angular](https://angular.dev/) + [Angular Material](https://material.angular.io/)
- TypeScript
- RxJS

## Como rodar localmente

Pré-requisitos: Node.js LTS e npm.

```bash
git clone https://github.com/Rangel-G/MyCurriculum-.git
cd MyCurriculum-
npm install
npm start
```

Depois abra `http://localhost:4200/` no navegador. A aplicação recarrega automaticamente ao salvar alterações nos arquivos-fonte.

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm start` | Servidor de desenvolvimento em `http://localhost:4200/` |
| `npm run build` | Build de produção em `dist/curriculum/` |
| `npm run watch` | Build de desenvolvimento contínuo |
| `npm test` | Testes unitários com Karma/Jasmine |

## Estrutura

```text
src/
├── app/          # Componente raiz, rotas, configuração e dados do currículo
├── sidebar/      # Sidebar com foto e navegação
├── index.html    # Página base (fontes Roboto e Material Icons)
└── styles.scss   # Estilos globais e tema do Material
```

## Autor

**João Vitor Rangel de Godoy** — estudante de Ciência da Computação na FAM e Assistente de Informática, de Americana, SP.

- GitHub: [@Rangel-G](https://github.com/Rangel-G)
