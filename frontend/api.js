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

    // Generic request helper
    async request(endpoint, options) {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        const contentType = response.headers.get("content-type") || "";
        const isJson = contentType.includes("application/json");
        const text = await response.text();

        if (!response.ok) {
            let message = text;
            if (isJson) {
                try {
                    const data = JSON.parse(text);
                    message = data.message || JSON.stringify(data);
                } catch {
                    // keep raw text
                }
            }
            throw new Error(`Request failed ${response.status}: ${message}`);
        }

        if (!text) return null;
        return isJson ? JSON.parse(text) : text;
    },

    // Generic GET request
    async get(endpoint) {
        return this.request(endpoint, {
            method: "GET",
            headers: this.getHeaders(),
        });
    },

    // Generic POST request
    async post(endpoint, data) {
        return this.request(endpoint, {
            method: "POST",
            headers: this.getHeaders(),
            body: JSON.stringify(data),
        });
    },

    // Generic PUT request
    async put(endpoint, data) {
        return this.request(endpoint, {
            method: "PUT",
            headers: this.getHeaders(),
            body: JSON.stringify(data),
        });
    }
};

export default api;