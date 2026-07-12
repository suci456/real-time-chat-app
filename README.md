# Real-Time Chat App 💬

A full-stack real-time chat application built with **React**, **Node.js**, **Express**, and **Socket.io**.

![Tech Stack](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react)
![Tech Stack](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js)
![Tech Stack](https://img.shields.io/badge/Realtime-Socket.io-010101?logo=socket.io)
![Tech Stack](https://img.shields.io/badge/Database-SQLite-003B57?logo=sqlite)

---

## ✨ Features

| Feature | Status |
|---------|--------|
| Real-time messaging via Socket.io | ✅ |
| Chat history persistence (SQLite) | ✅ |
| Message timestamps | ✅ |
| Username-based login (dummy auth) | ✅ (Bonus) |
| Typing indicators | ✅ (Bonus) |
| Online/offline user status | ✅ (Bonus) |
| Auto-scroll to latest message | ✅ |
| Reconnect handling | ✅ |
| Date dividers in chat history | ✅ |
| REST API fallback for messages | ✅ |

---

## 📁 Project Structure

```
real-time chat app/
├── backend/
│   ├── server.js              # Entry point
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── src/
│       ├── app.js             # Express setup
│       ├── config/
│       │   └── database.js    # SQLite init & schema
│       ├── controllers/
│       │   ├── message.controller.js
│       │   └── user.controller.js
│       ├── models/
│       │   ├── message.model.js
│       │   └── user.model.js
│       ├── routes/
│       │   ├── message.routes.js
│       │   └── user.routes.js
│       ├── services/
│       │   └── message.service.js
│       ├── socket/
│       │   └── socketHandler.js  # All Socket.io events
│       └── utils/
│           └── logger.js
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── .env
    ├── package.json
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css              # Global design system
        ├── components/
        │   ├── Header.jsx
        │   ├── MessageBubble.jsx
        │   ├── MessageInput.jsx
        │   ├── MessageList.jsx
        │   ├── TypingIndicator.jsx
        │   └── UserList.jsx
        ├── context/
        │   ├── AuthContext.jsx
        │   └── SocketContext.jsx
        ├── hooks/
        │   └── useMessages.js
        ├── pages/
        │   ├── Login.jsx
        │   └── Chat.jsx
        ├── services/
        │   ├── api.js
        │   └── socket.js
        └── utils/
            └── timeFormat.js
```

---

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

---

### Backend Setup

```bash
# Navigate to the backend directory
cd "real-time chat app/backend"

# Install dependencies
npm install

# Copy environment file
copy .env.example .env   # Windows
# OR
cp .env.example .env     # macOS/Linux

# Start the server
npm start

# OR for development with auto-reload:
npm run dev
```

The backend will start on **http://localhost:5000**

---

### Frontend Setup

```bash
# In a new terminal, navigate to the frontend directory
cd "real-time chat app/frontend"

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend will start on **http://localhost:5173**

---

## 🌐 Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | HTTP server port |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Frontend URL for CORS |
| `DB_PATH` | `./chat.db` | SQLite database file path |
| `NODE_ENV` | `development` | Node environment |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:5000` | Backend REST API URL |
| `VITE_SOCKET_URL` | `http://localhost:5000` | Socket.io server URL |

---

## 🔌 API Reference

### REST Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/messages?limit=100` | Fetch chat history |
| `POST` | `/api/messages` | Send a message (REST fallback) |
| `GET` | `/api/users/online` | Get online users |
| `GET` | `/health` | Server health check |

### Socket.io Events

**Client → Server:**

| Event | Payload | Description |
|-------|---------|-------------|
| `user:join` | `{ username }` | Join the chat room |
| `message:send` | `{ text }` | Send a message |
| `typing:start` | — | Started typing |
| `typing:stop` | — | Stopped typing |

**Server → Client:**

| Event | Payload | Description |
|-------|---------|-------------|
| `online:users` | `{ users }` | Initial online users list |
| `user:joined` | `{ user, onlineUsers }` | User joined broadcast |
| `user:left` | `{ username, onlineUsers }` | User left broadcast |
| `message:new` | `{ message }` | New message broadcast |
| `typing:update` | `{ typingUsers }` | Who is currently typing |
| `error` | `{ message }` | Error feedback |

---

## 🏗️ Design Decisions

1. **SQLite over MongoDB/PostgreSQL**: Zero configuration needed; the DB file (`chat.db`) is created automatically. Perfect for local development and demos without needing an external DB server.

2. **Vite over Create React App**: Faster HMR and build times. The Vite proxy configuration eliminates CORS issues during development.

3. **Context + Custom Hooks architecture**: `AuthContext` handles user identity, `SocketContext` manages the socket lifecycle. `useMessages` encapsulates all real-time + REST state logic, keeping page components lean.

4. **Socket.io singleton**: A single socket instance is created and reused across the entire app to prevent multiple connections.

5. **Typing debounce**: `typing:start` is emitted only once when typing begins. A 2-second timeout emits `typing:stop` automatically, preventing socket spam.

6. **Auto-reconnect**: Socket.io's built-in reconnection with exponential backoff (5 attempts). A banner informs the user during reconnection.

7. **In-memory typing state**: Typing users are tracked server-side in a `Map<socketId, username>` for O(1) updates, not persisted to DB.

8. **WAL mode SQLite**: `PRAGMA journal_mode = WAL` enables concurrent reads, which is important since REST queries and socket events may hit the DB simultaneously.

---

## 💡 Assumptions

1. **Single global chat room**: All connected users share one room. Room/channel support can be added by scoping socket events to `socket.join(roomId)`.
2. **No message deletion or editing**: Append-only message history.
3. **No persistent sessions**: Username is stored in `sessionStorage`; refreshing the page keeps the same user in the same tab, but closing the tab clears it.
4. **Message limit**: History fetch defaults to the last 100 messages.
5. **No authentication tokens**: The username is trusted as-is (dummy auth). In production, replace with JWT authentication.

---

## 🧪 Testing the App

1. Open **http://localhost:5173** in two different browser tabs (or windows).
2. Enter different usernames in each tab and click **Join Chat**.
3. Type a message in one tab — observe the **typing indicator** in the other.
4. Send the message — it appears instantly in **both tabs**.
5. Refresh one tab — the **chat history loads** from SQLite.
6. Close a tab — the user disappears from the **online users list**.
