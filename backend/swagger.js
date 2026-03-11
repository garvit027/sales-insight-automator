import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Sales Insight Automator API",
      version: "1.0.0",
      description: "Secure API for uploading sales data files to generate AI insights and email reports",
    },
    servers: [
      {
        url: "/api",
        description: "API Server",
      },
    ],
  },
  apis: ["./routes/*.js"], 
};

const specs = swaggerJsDoc(options);

export const setupSwagger = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
  console.log("Swagger UI available at /api-docs");
};
