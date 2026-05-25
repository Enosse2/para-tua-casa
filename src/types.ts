export interface Project {
  id: number;
  title: string;
  category: 'Moradia' | 'Remodelação' | 'Planta' | 'Comercial';
  image: string;
  description: string;
  location: string;
  area: string;
  timeline: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  comment: string;
  stars: number;
  avatar: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
  longDescription: string;
}
