const API_URL = "http://localhost:5000/api";

const api = {
    // Helper to get headers with the Token
    getHeaders() {
        const token = localStorage.getItem("token");
        return {
            "Content-Type": "application/json",
            "Authorization": token ? `Bearer ${token}` : ""
        };
    },

    // Generic GET request
    async get(endpoint) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "GET",
            headers: this.getHeaders(),
        });
        return response.json();
    },

    // Generic POST request
    async post(endpoint, data) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "POST",
            headers: this.getHeaders(),
            body: JSON.stringify(data),
        });
        return response.json();
    },

    // Generic PUT request
    async put(endpoint, data) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: "PUT",
            headers: this.getHeaders(),
            body: JSON.stringify(data),
        });
        return response.json();
    }
};

export default api;