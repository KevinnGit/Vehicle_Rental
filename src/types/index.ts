export interface Vehicle {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string;
  description: string;
  seats: number;
  transmission: string;
  fuelType: string;
}

export interface Booking {
  id: string;
  vehicleId: string;
  vehicleName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed';
}
