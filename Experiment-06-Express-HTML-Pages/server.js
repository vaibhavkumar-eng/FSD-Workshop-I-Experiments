import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function servePage(filename, res) {
    try {
        const filePath = path.join(__dirname, "public", filename);
        const content = await readFile(filePath, "utf8");
        res.type("html").send(content);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
}

app.get("/", (req, res) => {
    servePage("index.html", res);
});

app.get("/about", (req, res) => {
    servePage("about.html", res);
});

app.get("/contact", (req, res) => {
    servePage("contact.html", res);
});

app.use((req, res) => {
    res.status(404).send("Page not found");
});
app.listen(3001, () => {
    console.log("Open http://localhost:3001");
});