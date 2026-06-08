// OpenAPI (Swagger) spetsifikatsiyasi — Oqituvchilar API
export const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "Oqituvchilar API",
    version: "1.0.0",
    description: "O'qituvchilar uchun CRUD backend (Express + SQLite)",
  },
  servers: [{ url: "http://localhost:3000", description: "Local server" }],
  tags: [
    { name: "Oqituvchilar", description: "O'qituvchilar bilan ishlash" },
    { name: "Oquvchilar", description: "O'quvchilar bilan ishlash" },
  ],
  components: {
    schemas: {
      Oqituvchi: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          ism: { type: "string", example: "Ali" },
          familiya: { type: "string", example: "Valiyev" },
          fan: { type: "string", nullable: true, example: "Matematika" },
          created_at: { type: "string", example: "2026-06-07 11:42:37" },
        },
      },
      OqituvchiInput: {
        type: "object",
        required: ["ism", "familiya"],
        properties: {
          ism: { type: "string", example: "Dilshod" },
          familiya: { type: "string", example: "Toshev" },
          fan: { type: "string", example: "Kimyo" },
        },
      },
      Oquvchi: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          ism: { type: "string", example: "Sardor" },
          familiya: { type: "string", example: "Aliyev" },
          sinf: { type: "string", nullable: true, example: "9-A" },
          created_at: { type: "string", example: "2026-06-07 11:42:37" },
        },
      },
      OquvchiInput: {
        type: "object",
        required: ["ism", "familiya"],
        properties: {
          ism: { type: "string", example: "Malika" },
          familiya: { type: "string", example: "Yusupova" },
          sinf: { type: "string", example: "11-B" },
        },
      },
      Error: {
        type: "object",
        properties: { error: { type: "string", example: "O'qituvchi topilmadi" } },
      },
    },
  },
  paths: {
    "/api/oqituvchilar": {
      get: {
        tags: ["Oqituvchilar"],
        summary: "Barcha o'qituvchilar ro'yxati",
        responses: {
          200: {
            description: "Muvaffaqiyatli",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Oqituvchi" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Oqituvchilar"],
        summary: "Yangi o'qituvchi qo'shish",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/OqituvchiInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Yaratildi",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Oqituvchi" },
              },
            },
          },
          400: {
            description: "Noto'g'ri ma'lumot",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
    },
    "/api/oqituvchilar/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer" },
          description: "O'qituvchi ID raqami",
        },
      ],
      get: {
        tags: ["Oqituvchilar"],
        summary: "Bitta o'qituvchini olish",
        responses: {
          200: {
            description: "Topildi",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Oqituvchi" },
              },
            },
          },
          404: {
            description: "Topilmadi",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
      put: {
        tags: ["Oqituvchilar"],
        summary: "O'qituvchini yangilash",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/OqituvchiInput" },
            },
          },
        },
        responses: {
          200: {
            description: "Yangilandi",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Oqituvchi" },
              },
            },
          },
          404: {
            description: "Topilmadi",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
      delete: {
        tags: ["Oqituvchilar"],
        summary: "O'qituvchini o'chirish",
        responses: {
          200: {
            description: "O'chirildi",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "O'chirildi" },
                    id: { type: "integer", example: 2 },
                  },
                },
              },
            },
          },
          404: {
            description: "Topilmadi",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
    },
    "/api/oquvchilar": {
      get: {
        tags: ["Oquvchilar"],
        summary: "Barcha o'quvchilar ro'yxati",
        responses: {
          200: {
            description: "Muvaffaqiyatli",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Oquvchi" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Oquvchilar"],
        summary: "Yangi o'quvchi qo'shish",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/OquvchiInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Yaratildi",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Oquvchi" },
              },
            },
          },
          400: {
            description: "Noto'g'ri ma'lumot",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
    },
    "/api/oquvchilar/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer" },
          description: "O'quvchi ID raqami",
        },
      ],
      get: {
        tags: ["Oquvchilar"],
        summary: "Bitta o'quvchini olish",
        responses: {
          200: {
            description: "Topildi",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Oquvchi" },
              },
            },
          },
          404: {
            description: "Topilmadi",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
      put: {
        tags: ["Oquvchilar"],
        summary: "O'quvchini yangilash",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/OquvchiInput" },
            },
          },
        },
        responses: {
          200: {
            description: "Yangilandi",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Oquvchi" },
              },
            },
          },
          404: {
            description: "Topilmadi",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
      delete: {
        tags: ["Oquvchilar"],
        summary: "O'quvchini o'chirish",
        responses: {
          200: {
            description: "O'chirildi",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string", example: "O'chirildi" },
                    id: { type: "integer", example: 2 },
                  },
                },
              },
            },
          },
          404: {
            description: "Topilmadi",
            content: {
              "application/json": { schema: { $ref: "#/components/schemas/Error" } },
            },
          },
        },
      },
    },
  },
};
