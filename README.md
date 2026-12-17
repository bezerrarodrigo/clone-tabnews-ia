# clone-tabnews-ia

Implementação do https://tabnews.com.br utilizando agentes de IA

## Desenvolvimento

Use Node.js >=22.22.1 e instale as dependências com:

```sh
npm ci
```

### Banco de dados local

Com o Docker e o Docker Compose instalados, copie o arquivo de exemplo e defina
uma senha local em `.env.development`:

```sh
cp .env.development.example .env.development
```

Inicie o PostgreSQL 19.0 com:

```sh
docker compose up -d
```

O banco fica disponível em `localhost:5432`, com usuário, senha e nome do banco
definidos em `.env.development`. Os dados persistem em um volume Docker. Para
parar o serviço, execute `docker compose down`. As credenciais são aplicadas
na criação inicial do volume; alterá-las depois não modifica o banco existente.

Quando `DATABASE_URL` estiver definida, a aplicação usa essa URL em vez das
variáveis `POSTGRES_*`. A conexão por URL usa TLS por padrão. Para o Neon na
Vercel, configure `DATABASE_URL` no ambiente Preview; prefira `sslmode=verify-full`
na URL para exigir a validação do certificado e do hostname.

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

O ESLint aplica as regras recomendadas do plugin Vitest aos arquivos de teste.

Com o banco local em execução, use `npm test` para compilar a aplicação e
executar os testes E2E contra o PostgreSQL real. O servidor de teste é encerrado
ao final. As credenciais de `.env.development` são carregadas nos testes; em
produção, forneça as variáveis de ambiente ao processo da aplicação.

A rota `GET /api/v1/status` retorna a data e hora em UTC, a versão do PostgreSQL,
o limite global de conexões e o número de conexões abertas no banco configurado.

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
