import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000'; // Your FastAPI backend URL

// 1. Generate Place Suggestions
const generatePlaces = (preferences) => {
    return axios.post(`${API_URL}/generate`, preferences);
};

// 2. Get Local Info (Attractions & Cuisines)
const getLocalInfo = (preferences, selected_place) => {
    return axios.post(`${API_URL}/local-info`, {
        preferences,
        selected_place,
    });
};

// 3. Get the Final Trip Schedule
const getSchedule = (preferences, selected_place, selected_attractions, selected_cuisines) => {
    return axios.post(`${API_URL}/schedule-trip`, {
        preferences,
        selected_place,
        selected_attractions,
        selected_cuisines,
    });
};

const tripService = {
    generatePlaces,
    getLocalInfo,
    getSchedule,
};

export default tripService;