# Site Banner API with Redis

A minimal Node.js (CommonJS) and Express API that stores, reads, checks existence of, and deletes a site banner message using Redis.

## Project Structure

```text
project-root/
├── server.js
├── .env
└── src/
    └── config/
        └── redis.js
```

## Setup

1. Install dependencies:

   ```bash
   npm install express redis dotenv
   ```

2. Create a `.env` file in the project root:

   ```env
   REDIS_USERNAME=default
   REDIS_PASSWORD=your_redis_password
   REDIS_HOST=your_redis_host
   REDIS_PORT=your_redis_port
   
   ```

3. Configure the Redis client in `src/config/redis.js`:

   ```js
   const { createClient } = require('redis');
   
   const client = createClient({
     username: process.env.REDIS_USERNAME || 'default',
     password: process.env.REDIS_PASSWORD,
     socket: {
       host: process.env.REDIS_HOST,
       port: Number(process.env.REDIS_PORT),
     },
   });
   
   client.on('error', (err) => console.log('Redis Client Error', err));
   
   module.exports = client;
   ```

4. Wire up the Express routes in `server.js`:

   ```js
   require('dotenv').config();
   const express = require('express');
   const client = require('./src/config/redis');
   
   const app = express();
   app.use(express.json());
   
   const BANNER_KEY = 'banner:message';
   
   app.post('/banner', async (req, res) => {
     await client.set(BANNER_KEY, req.body.message || 'Welcome to chai aur redis!');
     res.json({ success: true });
   });
   
   app.get('/banner', async (req, res) => {
     const message = await client.get(BANNER_KEY);
     res.json({ message });
   });
   
   app.get('/banner/exists', async (req, res) => {
     const exists = await client.exists(BANNER_KEY);
     res.json({ exists: Boolean(exists) });
   });
   
   app.delete('/banner', async (req, res) => {
     await client.del(BANNER_KEY);
     res.json({ success: true });
   });
   
   async function start() {
     await client.connect();
     app.listen(3000, () => {
       console.log('Server running on port 3000');
     });
   }
   
   start();
   ```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/banner` | Sets or updates the banner message in Redis using `SET` |
| `GET` | `/banner` | Fetches the current banner message using `GET` |
| `GET` | `/banner/exists` | Checks whether the banner key exists in Redis using `EXISTS` |
| `DELETE` | `/banner` | Deletes the banner key from Redis using `DEL` |

## Running the Server

```bash
node server.js
```

