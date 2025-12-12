import api from "./axios";

const emitPlansChanged = () => {
	if (typeof window !== "undefined") {
		window.dispatchEvent(new Event("plans-changed"));
	}
};

export const createPlan = async (data) => {
	console.log("Creating study plan with data:", data);
	const res = await api.post("/studyplan/createstudyplan", data);
	emitPlansChanged();
	return res.data;
};

export const getPlans = async () => {
	const { data } = await api.get("/studyplan/getstudyplans");
	console.log("Fetched study plans:", data);
	return Array.isArray(data?.studyPlans) ? data.studyPlans : [];
};

export const updatePlan = async (id, data) => {
	const res = await api.put(`/studyplan/editstudyplan/${id}`, data);
	emitPlansChanged();
	return res.data;
};

export const deletePlan = async (id) => {
	const res = await api.delete(`/studyplan/deletestudyplan/${id}`);
	emitPlansChanged();
	return res.data;
};