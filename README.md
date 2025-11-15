# API de Autenticação (Login e Registro)

API REST construída com Node.js, Express e MongoDB para suportar os endpoints de registro e login.

## Endpoints

| Método | Rota                 | Descrição                                 |
| ------ | -------------------- | ----------------------------------------- |
| POST   | `/api/auth/register` | Cria um novo usuário (nome, email, senha) |
| POST   | `/api/auth/login`    | Valida email/senha e retorna sucesso      |

## Documentação Swagger

- UI interativa: `http://localhost:3000/docs`

O Swagger descreve as requisições de login e registro, payloads, respostas e possíveis códigos de erro (400/401).

### Possíveis respostas

- `200 OK` com mensagem de sucesso (login)
- `201 Created` com mensagem de sucesso (registro)
- `400 Bad Request` para dados inválidos
- `401 Unauthorized` para credenciais incorretas

## Como executar localmente

### Backend

1. Entre na pasta do backend:
   ```bash
   cd backend
   ```
2. Copie o arquivo de variáveis e ajuste o que for necessário (ex.: `CORS_ORIGINS`):
   ```bash
   cp .env.example .env
   ```
3. Suba API e MongoDB com Docker:
   ```bash
   docker compose up -d
   ```

### Frontend

1. Entre na pasta do frontend:
   ```bash
   cd frontend
   ```
2. Copie o `.env.example` para `.env` e confirme `VITE_API_BASE_URL` apontando para o backend:
   ```bash
   cp .env.example .env
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

### Testes E2E com Cypress

O frontend possui um teste end-to-end (`cypress/e2e/autenticacao.cy.js`) que cobre o fluxo de login. Para executar:

1. Em outro terminal abra o frontend:

```bash
cd frontend
```

2. Execute os teste e2e:

```bash
npm run cy:open # ou npm run cy:run para modo headless
```
