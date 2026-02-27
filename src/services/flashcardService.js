import api from "./api";

const getFlashcards = async () => {
  const token = localStorage.getItem("token");

  const res = await api.get("/flashcards", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.data;
};

const updateFlashcardProgress = async (data) => {
  const token = localStorage.getItem("token");

  const res = await api.post("/flashcards/progress", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export default {
  getFlashcards,
  updateFlashcardProgress,
};