import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { prisma } from './lib/prisma';

interface RoomSyncData {
  roomId: string;
  playbackTime: number;
  isPlaying?: boolean;
  videoUrl?: string;
}

export const setupSocketIO = (server: HttpServer) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on('connection', (socket: Socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // 1. Join Room
    socket.on('join_room', async ({ roomId, userId, username }) => {
      socket.join(roomId);
      console.log(`👤 User ${username} (${userId}) joined room: ${roomId}`);

      socket.to(roomId).emit('user_joined', {
        userId,
        username,
        message: `${username} joined the party!`,
      });
    });

    // 2. Video Control: Play
    socket.on('video_play', async ({ roomId, playbackTime }: RoomSyncData) => {
      await prisma.room.update({
        where: { id: roomId },
        data: { isPlaying: true, playbackTime },
      });
      socket.to(roomId).emit('video_play', { playbackTime });
    });

    // 3. Video Control: Pause
    socket.on('video_pause', async ({ roomId, playbackTime }: RoomSyncData) => {
      await prisma.room.update({
        where: { id: roomId },
        data: { isPlaying: false, playbackTime },
      });
      socket.to(roomId).emit('video_pause', { playbackTime });
    });

    // 4. Video Control: Seek
    socket.on('video_seek', async ({ roomId, playbackTime }: RoomSyncData) => {
      await prisma.room.update({
        where: { id: roomId },
        data: { playbackTime },
      });
      socket.to(roomId).emit('video_seek', { playbackTime });
    });

    // 5. Change Video URL
    socket.on('change_video', async ({ roomId, videoUrl }: RoomSyncData) => {
      if (!videoUrl) return;
      await prisma.room.update({
        where: { id: roomId },
        data: { currentVideo: videoUrl, playbackTime: 0, isPlaying: true },
      });
      io.to(roomId).emit('change_video', { videoUrl });
    });

    // 6. Real-time Chat
    socket.on('send_message', async ({ roomId, userId, content }) => {
      try {
        const message = await prisma.chatMessage.create({
          data: {
            content,
            userId,
            roomId,
          },
          include: {
            user: {
              select: { id: true, username: true },
            },
          },
        });

        io.to(roomId).emit('new_message', message);
      } catch (err) {
        console.error('Error saving chat message:', err);
      }
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });

  return io;
};