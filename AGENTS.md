# Contexto do projeto

O **clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br)
utilizando agentes de IA, conforme descrito no `README.md`.

## Base técnica

- Next.js e React.
- A interface utiliza o App Router, no diretório `app/`.

## Testes

- Toda rota deve ter teste E2E que acesse um banco de dados real, sem mocks do banco.

## GitHub Flow

- Antes de iniciar uma alteração, atualize as referências remotas (`git fetch origin`) e crie a branch de trabalho a partir da branch base mais atualizada (`origin/main`).
- Faça as alterações em uma branch dedicada e abra um pull request para `main`; não envie commits diretamente para `main`.
- Mantenha a branch de trabalho atualizada com `main` durante o desenvolvimento e integre-a somente após a aprovação e a conclusão das verificações exigidas.
- Após o merge, apague a branch de trabalho local e a remota. Nunca apague a branch base (`main`).
