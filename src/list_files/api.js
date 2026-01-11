import axios from 'axios';

// Set your backend base URL
const API_BASE_URL = 'http://localhost:8000/api/students';

const StudentApi = {
    getAllStudents: () => {
        return axios.get(API_BASE_URL);
    },
    getStudentById: (id) => {
        return axios.get(`${API_BASE_URL}/${id}`);
    },
    createStudent: (studentData) => {
        return axios.post(API_BASE_URL, studentData);
    },
    updateStudent: (id, studentData) => {
        return axios.put(`${API_BASE_URL}/${id}`, studentData);
    },
    deleteStudent: (id) => {
        return axios.delete(`${API_BASE_URL}/${id}`);
    }
};

export default StudentApi;