import express from 'express';
import notes from '../services/notes/routes/index.js';

const router = express.Router();

router.use('/', notes);

export default router;