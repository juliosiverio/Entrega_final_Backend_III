const swaggerJSDoc = require("swagger-jsdoc");

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Adoption API",
      version: "1.0.0",
      description: "Functional testing and Dockerized API for final assignment.",
    },
    servers: [{ url: "http://localhost:3002" }], // Cambia 3000 por 3002
  },
  apis: ["./src/routes/*.js"],
};

module.exports = swaggerJSDoc(swaggerOptions);
