import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { LandingPage } from '../pages/landing/LandingPage';
import { CreatePage } from '../pages/CreatePage';
import { JoinPage } from '../pages/JoinPage';
import { RoomLayout } from '../pages/room/RoomLayout';
import { RoomPage } from '../pages/room/RoomPage';
import { ParticipantsPage } from '../pages/room/ParticipantsPage';
import { RolesPage } from '../pages/room/RolesPage';
import { ChatPage } from '../pages/room/ChatPage';
import { ActivityPage } from '../pages/room/ActivityPage';
import { SettingsPage } from '../pages/room/SettingsPage';
import { ArchitecturePage } from '../pages/room/ArchitecturePage';
import { NotFoundPage } from '../pages/NotFoundPage';

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/create', element: <CreatePage /> },
  { path: '/join', element: <JoinPage /> },
  {
    path: '/room',
    element: <RoomLayout />,
    children: [
      { index: true, element: <RoomPage /> },
      { path: 'participants', element: <ParticipantsPage /> },
      { path: 'roles', element: <RolesPage /> },
      { path: 'chat', element: <ChatPage /> },
      { path: 'activity', element: <ActivityPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'architecture', element: <ArchitecturePage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
