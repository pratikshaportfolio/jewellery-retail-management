export interface Retailer {
  id: number;
  name: string;
  email: string;
  phone: string;
  city: string;
  status: 'active' | 'inactive';
}