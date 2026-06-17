import express from "express";
import { pageRoutes } from "./routes/pageRoutes";
import { apiRoutes } from "./routes/apiRoutes"; // ✅ TODO 5

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", "./src/views");
app.use(pageRoutes);
app.use(apiRoutes); // ✅ TODO 6

app.listen(3000, () => console.log("✅ Catálogo de Filmes rodando"));
