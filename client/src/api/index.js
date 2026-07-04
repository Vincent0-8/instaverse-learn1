import axios from "axios";

//create axios instance with a base url, it's like a base url to all the api calls
const api = axios.create({ baseURL: "https://instaverse-learn1.vercel.app" });

// This is to send the token to the backend for every api call
api.interceptors.request.use((req) => {
    if (localStorage.getItem("profile")) {
        const profile = JSON.parse(localStorage.getItem("profile"));
        req.headers.Authorization = `Bearer ${profile.token}`;
    }
    return req;
});

// api calls for stories
export const fetchStories = async () => api.get("/stories");
export const createStory = async (story) => api.post("/stories", story);
export const updateStory = async (id, story) => api.patch(`/stories/${id}`, story);
export const deleteStory = async (id) => api.delete(`/stories/${id}`);
export const likeStory = async (id) => api.patch(`/stories/${id}/likeStory`);

export const login = async (formValues) => api.post("/user/login", formValues);
export const signup = async (formValues) => api.post("/user/signup", formValues);