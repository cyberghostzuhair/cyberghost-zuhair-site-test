export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  project?: string;
}

// Keep empty until real, approved client testimonials are supplied — never invent fake reviews.
export const TESTIMONIALS: TestimonialItem[] = [];
