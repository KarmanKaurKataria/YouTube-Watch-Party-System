import { Router } from 'express';
import { createRoom, joinRoom, getRoomByCode } from '../controllers/room.controller';

const router = Router();

router.post('/create', createRoom);
router.post('/join', joinRoom);
router.get('/:code', getRoomByCode);

export default router;