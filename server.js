import express from "express";
import { InferenceClient } from "@huggingface/inference";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "32kb" }));
app.use(express.static("public"));

app.get("/", (_req, res) => res.redirect(302, "/index.html"));

app.post("/api/generate", async (req, res) => {
  const { model, prompt, width, height } = req.body ?? {};
  if (
    typeof model !== "string" ||
    typeof prompt !== "string" ||
    !prompt.trim() ||
    !Number.isInteger(width) ||
    !Number.isInteger(height)
  ) {
    return res.status(400).json({ error: "Model, prompt, width, and height are required." });
  }
  if (!process.env.HF_API_TOKEN) {
    return res.status(503).json({ error: "Server is missing HF_API_TOKEN." });
  }

  try {
    const client = new InferenceClient(process.env.HF_API_TOKEN);
    const image = await client.textToImage({
      model,
      inputs: prompt.trim(),
      provider: "auto",
      parameters: { width, height },
    });
    res.set("Content-Type", image.type || "image/png");
    res.send(Buffer.from(await image.arrayBuffer()));
  } catch (error) {
    console.error("Hugging Face image generation failed:", error);
    res.status(502).json({ error: error.message || "Image generation failed." });
  }
});

app.listen(port, () => {
  console.log(`Image generator running at http://localhost:${port}`);
});
