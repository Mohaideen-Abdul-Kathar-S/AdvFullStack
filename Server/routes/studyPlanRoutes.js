import express from "express";

import {createStudyPlan, getStudyPlans, editStudyPlan, deleteStudyPlan} from '../controllers/studyPlanController.js';

const router = express.Router();

router.post('/createstudyplan', createStudyPlan);
router.get('/getstudyplans', getStudyPlans);
router.put('/editstudyplan/:id', editStudyPlan);
router.delete('/deletestudyplan/:id', deleteStudyPlan);

export default router;