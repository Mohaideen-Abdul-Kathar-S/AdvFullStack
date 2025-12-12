import StudyPlan from '../models/StudyPlan.js';

export const createStudyPlan = async (req, res) => {
    const { planName, startDate, endDate, description, specialConstraints, aiSuggestion } = req.body;
    if(!planName || !startDate || !endDate){
        return res.status(400).json({message: "Please provide all required fields: planName, startDate, endDate"});
    }
    try{
        const newStudyPlan = new StudyPlan({
            planName,
            startDate,
            endDate,
            description,
            specialConstraints,
            aiSuggestion
        });
        const createdPlan = await newStudyPlan.save();
        res.status(200).json({message: "Study Plan Created Successfully", studyPlan: createdPlan});

    }catch(error){
        res.status(500).json({message: "Error in Creating Study Plan", error});
    }
}


export const getStudyPlans = async (req, res) => {
    try{
        const studyPlans = await StudyPlan.find().sort({createdAt: -1});
        res.status(200).json({message: "Study Plans Fetched Successfully", studyPlans});
    }catch(error){
        res.status(500).json({message: "Error in Fetching Study Plans", error});
    }
}

export const editStudyPlan = async (req, res) => {
    const { id } = req.params;
    const { planName, startDate, endDate, description, specialConstraints, aiSuggestion } = req.body;
    try{
        const updatedPlan = await StudyPlan.findByIdAndUpdate(id, {
            planName,
            startDate,
            endDate,
            description,
            specialConstraints,
            aiSuggestion
        }, { new: true });
        if(updatedPlan){
            res.status(200).json({message: "Study Plan Updated Successfully", studyPlan: updatedPlan});
        }else{
            res.status(404).json({message: "Study Plan Not Found"});
        }
    }catch(error){
        res.status(500).json({message: "Error in Updating Study Plan", error});
    }
}

export const deleteStudyPlan = async (req, res) => {
    const { id } = req.params;
    try{
        const deletedPlan = await StudyPlan.findByIdAndDelete(id);
        if(deletedPlan){
            res.status(200).json({message: "Study plan Deleted Successfully"});
        }else{
            res.status(404).json({message: "Study Plan Not Found"});
        }
    }catch(error){
        res.status(500).json({message: "Error in Deleting Study Plan", error});
    }   
}