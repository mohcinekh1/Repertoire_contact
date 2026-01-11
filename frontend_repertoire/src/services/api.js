import axios from 'axios';

// Utilise ton IP locale pour l'émulateur Android
const API_URL = 'http://192.168.11.101:3000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

const handleApiError = (error, context) => {
    if (error.response) {
        console.error(`❌ ${context} - Server Error:`, error.response.status, error.response.data);
    } else if (error.request) {
        console.error(`❌ ${context} - No Response (Network Error):`, error.request);
    } else {
        console.error(`❌ ${context} - Request Setup Error:`, error.message);
    }
    throw error;
};

export const contactsAPI = {
    getAllContacts: async () => {
        try {
            console.log('🔍 Fetching from:', API_URL + '/contacts');
            const response = await api.get('/contacts');
            console.log('✅ Response:', response.data);
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error getting contacts');
        }
    },

    createContact: async (contactData) => {
        try {
            console.log('🔍 Creating contact:', contactData);
            const response = await api.post('/contacts', {
                name: contactData.name,
                email: contactData.email,
                phone: contactData.phone,
                imageUrl: contactData.imageUrl,
                tags: contactData.tags,
            });
            console.log('✅ Contact created:', response.data);
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error creating contact');
        }
    },

    updateContact: async (id, contactData) => {
        try {
            const response = await api.put(`/contacts/${id}`, contactData);
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error updating contact');
        }
    },

    deleteContact: async (id) => {
        try {
            const response = await api.delete(`/contacts/${id}`);
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error deleting contact');
        }
    },
};

export const relationshipsAPI = {
    getRelations: async (contactId) => {
        try {
            const response = await api.get(`/relationships/${contactId}`);
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error getting relations');
        }
    },

    addFriend: async (fromId, toId) => {
        try {
            console.log(`📡 POST /relationships/add-friend`, { fromId, toId });
            const response = await api.post('/relationships/add-friend', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error adding friend');
        }
    },

    addWork: async (fromId, toId) => {
        try {
            console.log(`📡 POST /relationships/add-work`, { fromId, toId });
            const response = await api.post('/relationships/add-work', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error adding work');
        }
    },

    addFamily: async (fromId, toId) => {
        try {
            console.log(`📡 POST /relationships/add-family`, { fromId, toId });
            const response = await api.post('/relationships/add-family', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error adding family');
        }
    },

    blockContact: async (fromId, toId) => {
        try {
            const response = await api.post('/relationships/block-contact', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error blocking contact');
        }
    },

    removeFriend: async (fromId, toId) => {
        try {
            console.log(`📡 POST /relationships/remove-friend`, { fromId, toId });
            const response = await api.post('/relationships/remove-friend', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error removing friend');
        }
    },

    removeWork: async (fromId, toId) => {
        try {
            const response = await api.post('/relationships/remove-work', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error removing work relation');
        }
    },

    removeFamily: async (fromId, toId) => {
        try {
            const response = await api.post('/relationships/remove-family', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error removing family relation');
        }
    },

    unblockContact: async (fromId, toId) => {
        try {
            const response = await api.post('/relationships/unblock-contact', { fromId, toId });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error unblocking contact');
        }
    },

    deleteRelationship: async (fromId, toId, type) => {
        try {
            console.log(`📡 POST /relationships/delete`, { fromId, toId, type });
            const response = await api.post('/relationships/delete', { fromId, toId, type });
            return response.data;
        } catch (error) {
            handleApiError(error, 'Error deleting relationship');
        }
    },
};

export default api;
