require("dotenv").config();
const express = require("express");
const { client, connectRedis } = require("./src/config/redis");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const bannerKey = process.env.BANNERKEY;

const client = require("./src/config/redis");

app.post("/banner", async (req, res) => {
  await client.set(bannerKey, req.body.message || "Welcome to chai aur redis!");

  res.json({ success: true });
});

app.get('/banner', async (req, res) => {
  const message = await client.get(bannerKey);
  res.json({ message });
});

app.delete('/banner', async (req, res) => {
  await client.del(bannerKey);
  res.json({ success: true });
});

app.get('/banner/exists', async (req, res) => {
  const exists = await client.exists(bannerKey);
  res.json({ exists: Boolean(exists) });
});




async function startServer() {
  try {
    await connectRedis();
    console.log("Redis connected");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
