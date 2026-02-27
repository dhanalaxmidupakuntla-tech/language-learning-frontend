import api from "./api";

const getLessons = async () => {
  const res = await api.get("/lessons");
  return res.data;
};

export default { getLessons };