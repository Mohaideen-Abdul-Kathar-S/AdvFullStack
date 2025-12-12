// require('dotenv').config();
import dotenv from 'dotenv';
import {ConnectDB} from './config/MongoDB.js';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import studyPlanRoutes from './routes/studyPlanRoutes.js';

dotenv.config();
const app = express();

app.use(cors({"origin": "*"}));
app.use(express.json());

ConnectDB();

app.use('/api/user', authRoutes);
app.use('/api/studyplan', studyPlanRoutes)

app.listen(process.env.PORT, () => {
    console.log(`Server is running on the port ${process.env.PORT}`);
});