export interface Branch {
  id: number;
  retailerId: number;
  name: string;
  address: string;
  city: string;
  phone: string;
  status: 'active' | 'inactive';
}