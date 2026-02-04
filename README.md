# ChatWave

ChatWave is a MERN stack chat experience inspired by WhatsApp-style messaging and Instagram-style profile highlights (minus reels). It includes a secure authentication backend and a modern messaging UI shell.

## Features
- JWT-based authentication with hashed passwords.
- Thread and message endpoints ready to be connected to a real-time layer.
- Instagram-inspired profile panel with highlights and media grid.

## Getting started

### Server
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### Client
```bash
cd client
npm install
npm run dev
```

## Next steps
- Replace the sample chat payloads with real MongoDB collections.
- Add WebSocket support for live message delivery.
- Wire up the UI to the API endpoints.
