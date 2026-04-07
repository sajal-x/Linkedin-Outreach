# AutoReach Dashboard — Integration Guide

## What's been built

```
backend/
  websocket.js        ← WebSocket server (attach to existing express)
  server.js           ← Updated server (uses http.createServer)
  poller.js           ← Updated poller (broadcasts WS events on every action)

frontend/
  hooks/
    useAutoReachWS.js         ← Single hook, manages all WS state
  components/dashboard/
    StatCard.jsx              ← Animated metric card (count-up)
    ActivityFeed.jsx          ← Real-time event stream
    PipelineFunnel.jsx        ← CSS funnel (Total→Connected→DM→Replied→Converted)
    WSStatusBar.jsx           ← Connection status bar
  app/dashboard/
    page.jsx                  ← Main dashboard page (Next.js App Router)
  .env.local.example          ← Environment variables
```

---

## Step 1 — Backend setup

### Install new dependency
```bash
cd backend
npm install ws
```

### Update your server.js
Replace your existing server.js with the new one (uses `http.createServer`).
Key difference — wraps express in a native HTTP server so WS shares port 4000.

### Add websocket.js
Copy `websocket.js` into your backend root.

### Update poller.js
Copy the new `poller.js` into `backend/jobs/poller.js`.
It now calls `broadcast()` on every accept, DM sent, and error.

### Do the same for followup.js
Add these broadcast calls to your followup.js:
```js
import { broadcast, WS_EVENTS } from '../websocket.js'

// After sending a follow-up:
broadcast(WS_EVENTS.FOLLOWUP_SENT, { lead: lead.name, stats: updatedStats })

// On error:
broadcast(WS_EVENTS.ERROR, { message: err.message })
```

---

## Step 2 — Frontend setup

### Copy files into your Next.js project
```
hooks/useAutoReachWS.js           → src/hooks/
components/dashboard/StatCard.jsx → src/components/dashboard/
components/dashboard/ActivityFeed.jsx
components/dashboard/PipelineFunnel.jsx
components/dashboard/WSStatusBar.jsx
app/dashboard/page.jsx            → src/app/dashboard/
```

### Set environment variable
```bash
cp .env.local.example .env.local
# Edit .env.local:
# NEXT_PUBLIC_WS_URL=ws://localhost:4000/ws
```

---

## Step 3 — Run it

Terminal 1 — Backend:
```bash
cd backend
node server.js
# Output:
# 🚀 AutoReach running on http://localhost:4000
# 🔌 WebSocket on  ws://localhost:4000/ws
```

Terminal 2 — Frontend:
```bash
cd frontend
npm run dev
# Open http://localhost:3000/dashboard
```

---

## How the real-time flow works

```
LinkedIn action happens (accept / DM sent / error)
        ↓
poller.js calls broadcast(WS_EVENTS.DM_SENT, { ... })
        ↓
websocket.js sends JSON to all connected dashboard clients
        ↓
useAutoReachWS.js receives message via ws.onmessage
        ↓
handleMessage() updates React state (stats, pipeline, activity)
        ↓
React re-renders StatCards, ActivityFeed, PipelineFunnel instantly
```

No page refresh. No polling. Pure push.

---

## WebSocket events reference

| Event                     | Triggered when                        | Payload                          |
|---------------------------|---------------------------------------|----------------------------------|
| `system:connected`        | Dashboard connects                    | Full state snapshot              |
| `linkedin:accept`         | Someone accepts your request          | name, headline, stats, pipeline  |
| `linkedin:connection_sent`| You sent a connection request         | name                             |
| `dm:sent`                 | First DM delivered                    | lead, message preview, stats     |
| `dm:followup_sent`        | Follow-up delivered                   | lead, stats                      |
| `dm:failed`               | DM failed to send                     | lead, reason                     |
| `reply:received`          | Reply detected                        | lead, preview                    |
| `system:poll_start`       | LinkedIn poll begins                  | action description               |
| `system:poll_done`        | Poll finished                         | found count, new count           |
| `system:error`            | Any error                             | message                          |
| `system:ping`             | Keepalive every 30s                   | ts                               |

---

## Reconnection behavior
The `useAutoReachWS` hook auto-reconnects with exponential backoff:
- First retry: 2s
- Each failure: delay × 1.5
- Max delay: 30s

The dashboard shows connection status at all times in `WSStatusBar`.

---

## Adding more data to the dashboard later
1. Add `broadcast(WS_EVENTS.YOUR_EVENT, data)` in backend where the action happens
2. Add a `case 'your:event':` handler in `useAutoReachWS.js`
3. Update the relevant component to display the new data
