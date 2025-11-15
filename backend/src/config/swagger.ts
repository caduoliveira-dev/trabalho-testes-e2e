import { env } from "./environment";

export const swaggerDocument = {
  openapi: "3.0.3",
  info: {
    title: "Auth API",
    version: "1.0.0",
    description:
      "API REST simples para registro e login de usuários utilizando Node.js, Express e MongoDB.",
    contact: {
      name: "Equipe Auth API",
    },
  },
  servers: [
    {
      url: `http://localhost:${env.port}`,
      description: "Servidor local",
    },
  ],
  tags: [
    {
      name: "Auth",
      description: "Endpoints relacionados à autenticação",
    },
  ],
  components: {
    schemas: {
      RegisterRequest: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
          name: {
            type: "string",
            example: "Alice Doe",
          },
          email: {
            type: "string",
            format: "email",
            example: "alice@example.com",
          },
          password: {
            type: "string",
            format: "password",
            example: "senhaSuperSecreta",
          },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: {
            type: "string",
            format: "email",
            example: "alice@example.com",
          },
          password: {
            type: "string",
            format: "password",
            example: "senhaSuperSecreta",
          },
        },
      },
      AuthResponse: {
        type: "object",
        properties: {
          id: {
            type: "string",
          },
          name: {
            type: "string",
          },
          email: {
            type: "string",
            format: "email",
          },
          createdAt: {
            type: "string",
            format: "date-time",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
          },
        },
      },
      MessageResponse: {
        type: "object",
        properties: {
          message: {
            type: "string",
          },
        },
      },
      AuthSuccessResponse: {
        allOf: [
          { $ref: "#/components/schemas/MessageResponse" },
          {
            type: "object",
            properties: {
              user: {
                $ref: "#/components/schemas/AuthResponse",
              },
            },
          },
        ],
      },
      ErrorResponse: {
        type: "object",
        properties: {
          message: {
            type: "string",
          },
        },
      },
    },
  },
  paths: {
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Registrar usuário",
        description:
          "Cria um novo usuário a partir de nome, e-mail e senha. Retorna o usuário criado e mensagem de sucesso.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RegisterRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Usuário registrado com sucesso.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/AuthSuccessResponse",
                },
              },
            },
          },
          "400": {
            description:
              "Requisição inválida (dados incorretos ou e-mail já registrado).",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login de usuário",
        description:
          "Valida as credenciais de acesso (e-mail e senha). Retorna mensagem e dados básicos do usuário.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginRequest",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Login realizado com sucesso.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/AuthSuccessResponse",
                },
              },
            },
          },
          "400": {
            description: "Requisição inválida (payload fora do padrão).",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
          "401": {
            description: "Credenciais inválidas.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
  },
} as const;
