import axios from 'axios';

// The backend port is configured to 5000 in .env. We use localhost:5000 in development.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token in headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle unauthorized/expired token
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Optionally redirect to login or reload page
    }
    return Promise.reject(error);
  }
);

export interface ContactData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface CareerData {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  resume: File;
}

export interface InternshipData {
  fullName: string;
  email: string;
  phone: string;
  education: string;
  domain: string;
  duration: string;
  resume: File;
}

export interface WorkshopData {
  fullName: string;
  email: string;
  phone: string;
  education: string;
  workshop: string;
}

export const authApi = {
  register: async (data: any) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  login: async (data: any) => {
    const response = await api.post('/auth/login', data);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

export const contactApi = {
  submit: async (data: ContactData) => {
    const response = await api.post('/contact', data);
    return response.data;
  },
};

export const careerApi = {
  apply: async (data: CareerData) => {
    const formData = new FormData();
    formData.append('fullName', data.fullName);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('position', data.position);
    formData.append('resume', data.resume);

    const response = await api.post('/careers/apply', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export const internshipApi = {
  apply: async (data: InternshipData) => {
    const formData = new FormData();
    formData.append('fullName', data.fullName);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('education', data.education);
    formData.append('domain', data.domain);
    formData.append('duration', data.duration);
    formData.append('resume', data.resume);

    const response = await api.post('/internships/apply', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export const workshopApi = {
  register: async (data: WorkshopData) => {
    const response = await api.post('/workshops/register', data);
    return response.data;
  },
};

export const adminApi = {
  getUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },
  // Contact Messages
  getMessages: async () => {
    const response = await api.get('/admin/messages');
    return response.data;
  },
  deleteMessage: async (id: number) => {
    const response = await api.delete(`/admin/messages/${id}`);
    return response.data;
  },
  // Career Applications
  getApplications: async () => {
    const response = await api.get('/admin/applications');
    return response.data;
  },
  updateCareerStatus: async (id: number, status: string) => {
    const response = await api.patch(`/admin/applications/${id}/status`, { status });
    return response.data;
  },
  deleteCareer: async (id: number) => {
    const response = await api.delete(`/admin/applications/${id}`);
    return response.data;
  },
  // Internship Applications
  getInternships: async () => {
    const response = await api.get('/admin/internships');
    return response.data;
  },
  updateInternshipStatus: async (id: number, status: string) => {
    const response = await api.patch(`/admin/internships/${id}/status`, { status });
    return response.data;
  },
  deleteInternship: async (id: number) => {
    const response = await api.delete(`/admin/internships/${id}`);
    return response.data;
  },
  // Workshop Registrations
  getWorkshops: async () => {
    const response = await api.get('/admin/workshops');
    return response.data;
  },
  updateWorkshopStatus: async (id: number, status: string) => {
    const response = await api.patch(`/admin/workshops/${id}/status`, { status });
    return response.data;
  },
  deleteWorkshop: async (id: number) => {
    const response = await api.delete(`/admin/workshops/${id}`);
    return response.data;
  },
};

export default api;
