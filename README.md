# Demo Better Auth

Demo mínimo em Next.js App Router com login via GitHub, Better Auth e SQLite local.

## Configuração

1. Crie um OAuth App em GitHub Developer Settings.
2. Use `http://localhost:3000/api/auth/callback/github` como callback URL.
3. Copie `.env.local.example` para `.env.local` e preencha os valores.

## Rodar

```bash
npm install
npx @better-auth/cli migrate --config lib/auth.ts
npm run dev
```

Abra http://localhost:3000. O arquivo `better-auth.sqlite` será criado na raiz e guardará as tabelas de usuários, contas e sessões.
