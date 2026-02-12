export interface Unit {
  id: number;
  name: string;
  isOccupied: boolean;
  startTime: number | null; // Timestamp in milliseconds
}

export interface Transaction {
  id: string;
  unitName: string;
  startTime: number;
  endTime: number;
  durationMinutes: number; // For record keeping
  totalCost: number;
  hourlyRateSnapshot: number; // Rate at the time of billing
}

export interface AppState {
  units: Unit[];
  history: Transaction[];
  hourlyRate: number;
}
