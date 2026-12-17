export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';
export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}
export interface SearchResult {
  name?: string;
  latitude?: number;
  longitude?: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface SearchResponse {
  results?: City[];
}

export interface City {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  feature_code: string;
  country_code: string;
  admin1_id: number;
  population?: number;
  country_id: number;
  country: string;
}

export interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}
