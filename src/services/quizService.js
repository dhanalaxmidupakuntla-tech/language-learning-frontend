import api from "./api";

const getQuizByLesson = async (lessonId) => {
  const res = await api.get(`/quizzes/${lessonId}`);
  return res.data;
};

const submitQuizScore = async (data) => {
  const token = localStorage.getItem("token");

  const res = await api.post("/progress/quiz", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export default {
  getQuizByLesson,
  submitQuizScore,
};