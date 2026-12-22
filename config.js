// Satu-satunya tempat untuk mengatur Base URL API FlipPlay
const API_BASE_URL = 'https://flipplay-api-production.up.railway.app/api';

/**
 * Helper untuk mengambil token JWT dari localStorage
 */
function getToken() {
    return localStorage.getItem('flipplay_token');
}

/**
 * Helper untuk menyimpan token JWT ke localStorage
 */
function setToken(token) {
    localStorage.setItem('flipplay_token', token);
}

/**
 * Helper untuk menghapus token JWT dari localStorage
 */
function removeToken() {
    localStorage.removeItem('flipplay_token');
}

/**
 * Helper header JSON (opsional menyertakan Authorization Bearer Token)
 */
function getAuthHeaders(isJson = true) {
    const headers = {
        'Accept': 'application/json',
    };

    if (isJson) {
        headers['Content-Type'] = 'application/json';
    }

    const token = getToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
}