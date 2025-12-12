import api from "./axios";

export const loginUser = async (userName, password) => {
  console.log("Attempting to log in user:", userName, password);
  const res = await api.post("/user/loginuser", { userName, password });
  console.log("Login response:", res.data);
  return res.data;
};
