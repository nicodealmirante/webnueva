import express from 'express';
import cors from 'cors';
import turnos from './turnos.js';
const app = express();
app.use(cors());
app.use(express.json());
app.use('/turnos', turnos);
export default app;
