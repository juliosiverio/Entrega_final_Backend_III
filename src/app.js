const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");
const adoptionRouter = require("./routes/adoption.router");

const app = express();

app.use(express.json());
app.use("/api/adoptions", adoptionRouter);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res
      .status(400)
      .json({ status: "error", error: "Body must be a JSON object." });
  }
  return next(err);
});

module.exports = app;
