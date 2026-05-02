const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  // Intentionally concise for deployment logs
  console.log(`Server listening on port ${PORT}`);
});
