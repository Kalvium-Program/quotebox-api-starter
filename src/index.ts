import app from "./app";
import { loadConfig } from "./config";

const { port } = loadConfig(process.env);
app.listen(port, () => {
  console.log(`QuoteBox is running at http://localhost:${port}`);
});
