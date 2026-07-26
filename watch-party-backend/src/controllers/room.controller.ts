import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';

const createRoomSchema = z.object({
  title: z.string().min(3, 'Room name must be at least 3 characters'),
  videoUrl: z.string().optional(),
  userId: z.string(),
});

const joinRoomSchema = z.object({
  code: z.string().min(4, 'Room code must be at least 4 characters'),
  username: z.string().min(2, 'Username must be at least 2 characters'),
});

export const createRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, videoUrl, userId } = createRoomSchema.parse(req.body);

    // 1. User check (by ID or Username)
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { id: userId },
          { username: userId },
        ],
      },
    });

    // 2. If user doesn't exist, create auto user
    if (!user) {
      const hashedPassword = await bcrypt.hash(`${userId}-${Date.now()}`, 10);
      user = await prisma.user.create({
        data: {
          username: userId,
          email: `${userId.toLowerCase().replace(/\s+/g, '')}_${Date.now()}@party.com`,
          password: hashedPassword,
        } as any,
      });
    }

    // 3. Unique room code
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    // 4. Create Room with a default starter video
    const room = await prisma.room.create({
      data: {
        title,
        code: roomCode,
        currentVideo: videoUrl || 'jNQXAC9IVRw',
        isPlaying: false,
        playbackTime: 0,
        participants: {
          create: {
            userId: user.id,
            role: 'HOST',
          },
        },
      } as any,
      include: {
        participants: {
          include: {
            user: {
              select: { id: true, username: true, email: true },
            },
          },
        },
        messages: {
          include: {
            user: {
              select: { id: true, username: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    res.status(201).json({
      message: 'Room created successfully',
      room,
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      const zodErr = error as z.ZodError;
      res.status(400).json({ error: zodErr.issues[0]?.message || 'Validation failed' });
      return;
    }
    console.error('Error creating room:', error);
    res.status(400).json({ error: error.message || 'Failed to create room' });
  }
};

export const joinRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, username } = joinRoomSchema.parse(req.body);

    const room = await prisma.room.findUnique({
      where: { code: code.toUpperCase() },
      include: {
        participants: {
          include: {
            user: {
              select: { id: true, username: true, email: true },
            },
          },
        },
        messages: {
          include: {
            user: {
              select: { id: true, username: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }

    let user = await prisma.user.findFirst({
      where: { username },
    });

    if (!user) {
      const hashedPassword = await bcrypt.hash(`${username}-${Date.now()}`, 10);
      user = await prisma.user.create({
        data: {
          username,
          email: `${username.toLowerCase().replace(/\s+/g, '')}_${Date.now()}@party.com`,
          password: hashedPassword,
        } as any,
      });
    }

    const existingParticipant = await prisma.participant.findFirst({
      where: {
        roomId: room.id,
        userId: user.id,
      },
    });

    if (!existingParticipant) {
      await prisma.participant.create({
        data: {
          roomId: room.id,
          userId: user.id,
          role: 'MEMBER',
        },
      });
    }

    const updatedRoom = await prisma.room.findUnique({
      where: { id: room.id },
      include: {
        participants: {
          include: {
            user: {
              select: { id: true, username: true, email: true },
            },
          },
        },
        messages: {
          include: {
            user: {
              select: { id: true, username: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    res.status(200).json({ room: updatedRoom });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      const zodErr = error as z.ZodError;
      res.status(400).json({ error: zodErr.issues[0]?.message || 'Validation failed' });
      return;
    }
    console.error('Error joining room:', error);
    res.status(400).json({ error: error.message || 'Failed to join room' });
  }
};

export const getRoomByCode = async (req: Request, res: Response): Promise<void> => {
  try {
    const { code } = req.params;

    if (!code || typeof code !== 'string') {
      res.status(400).json({ error: 'Valid room code is required' });
      return;
    }

    const room = await prisma.room.findUnique({
      where: { code: code.toUpperCase() },
      include: {
        participants: {
          include: {
            user: {
              select: { id: true, username: true, email: true },
            },
          },
        },
        messages: {
          include: {
            user: {
              select: { id: true, username: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }

    res.status(200).json({ room });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};