import axios from 'axios';

const API_BASE_URL = '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    if (typeof response.data === 'string' && response.data.trim().toLowerCase().startsWith('<!doctype')) {
      return Promise.reject(new Error('API endpoint returned static HTML fallback'));
    }
    return response;
  },
  (error) => Promise.reject(error)
);


export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'customer';
}

export interface CollectionItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
  video_url?: string;
  description?: string;
  fabric_details?: string;
  work_type?: string;
  is_featured: boolean;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
  video_url?: string;
  likes_count: number;
  before_after: boolean;
  before_image_url?: string;
}

export interface InstagramMedia {
  id: number;
  handle: string;
  media_type: 'image' | 'video';
  media_url: string;
  video_url?: string;
  caption?: string;
  likes_count: number;
  comments_count: number;
  permalink?: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  category: string;
  description: string;
  icon_name: string;
  image_url?: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: number;
  customer_name: string;
  role_or_location?: string;
  image_url?: string;
  rating: number;
  review_text: string;
  outfit_type?: string;
}

export interface CustomRequest {
  id: number;
  customer_name: string;
  phone: string;
  email: string;
  category: string;
  occasion: string;
  budget_min: number;
  budget_max: number;
  description?: string;
  reference_images?: string;
  reference_videos?: string;
  pinterest_url?: string;
  instagram_url?: string;
  measurements_json?: string;
  delivery_date?: string;
  status: string;
  created_at: string;
}

export interface Appointment {
  id?: number;
  name: string;
  phone: string;
  email: string;
  preferred_date: string;
  preferred_time: string;
  message?: string;
  status?: string;
}

export interface SectionMedia {
  id?: number;
  section_key: string;
  title?: string;
  subtitle?: string;
  media_type?: 'image' | 'video';
  media_url: string;
  secondary_media_url?: string;
  button_text?: string;
  button_link?: string;
  updated_at?: string;
}

export const getSections = () => api.get<SectionMedia[]>('/sections');
export const getSection = (key: string) => api.get<SectionMedia>(`/sections/${key}`);
export const updateSection = (data: Partial<SectionMedia>) => api.post<SectionMedia>('/sections', data);
export const uploadMediaFile = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post<{ url: string; filename: string }>('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

