# WatchParty — Frontend

A premium, production-ready frontend for a YouTube Watch Party application. Built as an internship-portfolio-grade SPA meant to look like a real startup product, not a class project.

## Stack

React 19 · TypeScript · Vite · TailwindCSS v4 · Framer Motion · Three.js (React Three Fiber + Drei + postprocessing) · React Router · Socket.IO Client · Zustand · React Hot Toast · React Hook Form · clsx · axios

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
npm run lint        # oxlint
```

Copy `.env.example` to `.env` and point `VITE_API_BASE_URL` / `VITE_SOCKET_URL` at your Node/Express + Socket.IO backend when it's ready. Until then, everything runs against mocked data in `src/services/mockData.ts`.

## What's implemented

- **Landing page** — interactive Three.js hero (glowing play button, orbiting particles, floating glass "room portal" spheres, animated WebSocket connection lines, grid floor, bloom, mouse-driven camera parallax), features/architecture/tech-stack/stats sections, footer.
- **Room dashboard** — top navbar (room code, copy link, connection status, profile), collapsible sidebar (Dashboard, Participants, Roles, Chat, Activity, Settings, Architecture), embedded YouTube player with sync-ripple animation, permission-aware video controls, sync status bar.
- **Participants** — avatars, online/speaking indicators, host crown / moderator shield / participant / viewer icons, host-only manage menu.
- **Chat** — Discord-style panel, emoji picker, typing indicator, auto-scroll, timestamps.
- **Roles** — assign moderator/participant, transfer host, remove user, all via an animated modal; permission UI clearly states "You are Host / Moderator / Participant" and disables controls with an explanatory tooltip when not permitted.
- **Create / Join room** — full animated pages with `react-hook-form` validation, generated invite codes/links.
- **State** — 4 Zustand stores (auth, room, chat, UI) driving all of the above; a mocked `roomService` and a `socketEvents` module with placeholder emitters for every event listed in the spec (`join_room`, `leave_room`, `play`, `pause`, `seek`, `change_video`, `assign_role`, `remove_participant`, `sync_state`, `user_joined`, `user_left`, `role_assigned`, `participant_removed`).
- **States** — empty state, error state (used for "Room Not Found"), 404 page.

## Folder structure

```
src/
  components/
    layout/       Navbars, Sidebar
    buttons/       GradientButton, IconButton
    cards/         GlassCard, FeatureCard, StatCard
    badges/        RoleBadge, StatusBadge, LiveBadge
    animations/    FadeIn, StaggerContainer, AnimatedBlobs, PulseRipple, AuthPageShell
    three/         HeroScene + all R3F sub-components
    modals/        Modal, RoleManagementModal
    room/          VideoPlayer, VideoControls, SyncStatusBar, PermissionBanner
    participants/  ParticipantList, ParticipantItem
    chat/          ChatPanel, ChatMessage, ChatInput
    dashboard/     ActivityPanel, SettingsPanel, EmptyState, ErrorState, MiniArchitecture
  pages/
    landing/       LandingPage + sections
    room/           RoomLayout + every sidebar route
    CreatePage.tsx, JoinPage.tsx, NotFoundPage.tsx
  hooks/           useMousePosition, usePermissions, useSocketConnection
  store/           useAuthStore, useRoomStore, useChatStore, useUIStore (Zustand)
  services/        api.ts (axios), roomService.ts, mockData.ts
  socket/          socketClient.ts, socketEvents.ts (placeholder emitters)
  types/           user.ts, room.ts, chat.ts, socket.ts
  constants/        roles.ts, nav.ts, techStack.ts
  utils/            cn.ts, formatTime.ts, generateRoomId.ts, avatar.ts
  router/           AppRouter.tsx
```

## Extending toward the full spec

This build implements the core premium experience end-to-end and wires every socket event and role/permission rule from the brief. A few "bonus" items from the original spec (voice-wave animation, floating emoji reaction bursts over the video, achievement badges, keyboard-shortcut overlay, per-message read receipts) are intentionally left as follow-ups — the component/store structure here (e.g. `components/chat`, `hooks/`, `store/useUIStore.ts`) gives each of them an obvious, isolated place to live without touching the rest of the app.

## Connecting the real backend

1. Set `VITE_API_BASE_URL` and `VITE_SOCKET_URL` in `.env`.
2. Swap the bodies of `src/services/roomService.ts` for real `api.get`/`api.post` calls — signatures already match a REST shape.
3. In `src/socket/socketClient.ts`, call `getSocket().connect()` once a room is joined (see `useSocketConnection` hook, already wired to update the connection-status store on `connect` / `disconnect` / `reconnect_attempt`).
4. Listen for `sync_state`, `user_joined`, `user_left`, `role_assigned`, `participant_removed` from the server and dispatch them into `useRoomStore` / `useChatStore`.
