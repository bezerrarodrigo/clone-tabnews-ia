# clone-tabnews-ia

Implementação do https://tabnews.com.br utilizando agentes de IA

## Desenvolvimento

Use Node.js >=22.22.1 e instale as dependências com:

```sh
npm ci
```

O script `prepare` configura automaticamente o Husky após a instalação.
Antes de cada commit, o `lint-staged` verifica somente os arquivos adicionados
ao staging com `git add`:

- JavaScript (`.js`, `.jsx`, `.mjs` e `.cjs`): `eslint --fix` e, em seguida,
  `prettier --write`.
- Demais arquivos suportados pelo Prettier (como JSON, CSS e Markdown):
  `prettier --write --ignore-unknown`, respeitando `.prettierignore`.

As correções são incluídas automaticamente no commit, preservando alterações
fora do staging. Erros de lint não corrigíveis e erros de sintaxe que impeçam
a formatação bloqueiam o commit; corrija os arquivos e execute `git add` novamente.
Arquivos sem suporte no Prettier são ignorados.

Para executar as verificações manualmente:

```sh
npm run lint
npm run format:check
```

Para compilar a aplicação e verificar as respostas da página inicial e de uma
rota inexistente, execute `npm test`. O servidor de teste é encerrado ao final.

Nos pull requests, o workflow `ESLint, Prettier e testes` executa essas
verificações e `npm test` automaticamente no GitHub Actions com Node.js 24 e
instalação via `npm ci`.
O CI apenas verifica os arquivos, sem aplicar correções, e não instala os hooks
do Husky.

Configuração baseada na documentação oficial do
[Husky 9.1.7](https://github.com/typicode/husky/blob/v9.1.7/docs/get-started.md),
[lint-staged 17.7.0](https://github.com/lint-staged/lint-staged/blob/v17.7.0/README.md),
[ESLint 9](https://eslint.org/docs/v9.x/use/command-line-interface) e
[Prettier 3.10.1](https://github.com/prettier/prettier/blob/3.10.1/docs/cli.md).
