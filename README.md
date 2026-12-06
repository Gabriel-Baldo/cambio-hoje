# Câmbio Hoje — versão React (Projeto final)

Refatoração do serviço do Projeto 2 (conversor BRL, USD, EUR e BTC em JavaScript puro) para **React**, disciplina **Programação para Web 1 (UTFPR)**. A versão em JavaScript puro (`index.html`, `js/`, `css/`) foi mantida em [`legacy/`](legacy/README.md) para comparação.

- **Aplicação publicada:** https://gabriel-baldo.github.io/cambio-hoje/ (disponível depois do deploy; ver "Publicação")
- **Repositório:** https://github.com/Gabriel-Baldo/cambio-hoje

## Rodar

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Como cada incremento aparece no código

| # | Incremento | Onde |
|---|---|---|
| 1 | Migração para React | Vite + React na raiz do repositório; mesmo visual e mesmas funções do original |
| 2 | Componentização | `src/components/`: `Secao`, `Campo`, `SeletorMoeda`, `Opcoes` (genéricos); `FormularioConversao`, `Resultado`, `ListaFavoritas`, `Historico`, `Cabecalho`, `Rodape`, `Anuncio`, `StatusCotacoes` |
| 3 | Estado | `useState` em `context/ConversorContext.jsx` (entrada, favoritas, histórico, cotações); o resultado é derivado no render por `lib/conversao.js#calcular`; nenhum `document.getElementById` |
| 4 | Efeitos e ciclo de vida | `hooks/useCotacoes.js` (carrega ao montar, cancela com `AbortController`), `hooks/useLocalStorage.js` (persiste a cada mudança), `hooks/useVisitas.js` (conta uma vez, mesmo em StrictMode) |
| 5 | Serviços e APIs | `services/cotacoes.js` (`fetch`, `async/await`, `Promise.all` sobre BCB e CoinGecko), `services/armazem.js` |
| 6 | Navegação | React Router (`HashRouter`): `/`, `/historico`, `/como-funciona` e página não encontrada; `NavLink` no cabeçalho, `useNavigate` ao recarregar um item do histórico |
| 7 | Qualidade e publicação | Vitest nas funções puras e serviços, `npm run build`, workflow de deploy, esta comparação |

## Estrutura

```
src
├── config/      moedas, fontes das APIs, constantes, rotas, textos
├── lib/         funções puras (conversão, formatação, histórico, favoritas, preferências)
├── services/    cotacoes (fetch) e armazem (localStorage com JSON seguro)
├── hooks/       useCotacoes, useLocalStorage, useVisitas
├── context/     ConversorContext (estado compartilhado entre rotas)
├── components/  componentes reutilizáveis
├── pages/       uma página por rota
└── __tests__/   testes Vitest
```

## Funcionalidades

- Conversão entre BRL, USD, EUR e BTC com cotações do Banco Central (PTAX/SGS) e CoinGecko, sem chave de API.
- Preferências (valor, De e Para) salvas e restauradas.
- Histórico das últimas 10 conversões, gravado só ao clicar em Converter, sem duplicar a conversão idêntica à mais recente; clicar num item recarrega o formulário.
- Moedas favoritas, exibidas primeiro nos selects num grupo "Favoritas".
- `localStorage` bloqueado, JSON corrompido ou de tipo errado não quebram a página.

## Comparação com a versão em JavaScript puro

| Aspecto | JavaScript puro (`legacy/`) | React (raiz) |
|---|---|---|
| Atualizar a tela | `innerHTML`, `createElement` e `textContent` chamados à mão em cada evento | A interface é uma função do estado; o React atualiza o DOM |
| Eventos | `addEventListener` ligado a ids do HTML | Props `onChange`/`onSubmit` no JSX |
| Estado | Objeto `state` mais o próprio DOM como fonte de verdade | `useState` e Context; o DOM não guarda estado |
| Reaproveitamento | Funções soltas; HTML repetido nos dois selects | Componentes com props (`Campo`, `SeletorMoeda`, `Secao`) |
| Carregar dados | `carregarCotacoes()` chamada no fim do script | `useEffect` com cancelamento no desmonte |
| Persistência | Chamadas diretas em `app.js` | Hook `useLocalStorage` sobre um `criarArmazem` equivalente |
| Páginas | Uma só, âncoras `#` | Rotas com React Router |
| Testes | Manuais no navegador | Vitest + Testing Library (jsdom): funções puras, serviços, hooks em StrictMode e o fluxo completo da `App` com fetch e storage injetados |
| Publicação | Arquivos estáticos servidos diretamente, sem build | Build do Vite publicado por GitHub Actions |
| Custo | Sem build nem dependências; um único `app.js` (~120 linhas, ~370 com histórico e favoritas) | Build e dependências (`react`, `react-router-dom`, `vite`); mais arquivos, cada um menor |

## Publicação (GitHub Pages)

O workflow `.github/workflows/deploy-react.yml` roda os testes, gera `dist` e publica. O Pages do repositório está configurado em **Settings → Pages → Source: GitHub Actions**, e a raiz do site é a versão React. O build usa `base: './'` e `HashRouter`, então funciona em qualquer subcaminho do Pages.
