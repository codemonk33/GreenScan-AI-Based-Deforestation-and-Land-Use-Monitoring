/**
 * GreenScan AI – Mobile API Client Service
 * Connects the React Native app to the backend REST API with offline fallback.
 */
import { CULTIVATED_FIELDS, SOIL_CROP_RECOMMENDATIONS } from '../data/mockAgriData';
import { CultivatedField, SoilRecommendation } from '../types/agri';

export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: {
    token: string;
    farmer: {
      id: string;
      name: string;
      email: string;
      farmName: string;
      totalFieldsCount: number;
      totalAcres: number;
      unreadNotifications: number;
    };
  };
}

export interface ProfileResponse {
  success: boolean;
  message?: string;
  data?: {
    id: string;
    name: string;
    email: string;
    farmName: string;
    totalFieldsCount: number;
    totalAcres: number;
    unreadNotifications: number;
    memberSince?: string;
    location?: string;
    certifications?: string[];
  };
}

// Physical Android devices use localhost via `adb reverse tcp:5001 tcp:5001`.
// Android Emulators need 10.0.2.2. iOS Simulator uses localhost.
// Since we are running on a physical device with adb reverse, localhost works for all.
const BASE_URL = 'http://localhost:5001/api/v1';

export class ApiClient {
  /**
   * Fetch all fields from backend
   */
  static async getFields(): Promise<CultivatedField[]> {
    try {
      const response = await fetch(`${BASE_URL}/fields`);
      if (!response.ok) { throw new Error(`HTTP error ${response.status}`); }
      const json: any = await response.json();
      return json.data;
    } catch (error) {
      console.warn('[ApiClient] Backend unreachable, using cached field data:', error);
      return CULTIVATED_FIELDS;
    }
  }

  /**
   * Fetch specific field by ID
   */
  static async getFieldById(fieldId: string): Promise<CultivatedField> {
    try {
      const response = await fetch(`${BASE_URL}/fields/${fieldId}`);
      if (!response.ok) { throw new Error(`HTTP error ${response.status}`); }
      const json: any = await response.json();
      return json.data;
    } catch (error) {
      console.warn('[ApiClient] Field details fallback:', error);
      return CULTIVATED_FIELDS.find(f => f.id === fieldId) || CULTIVATED_FIELDS[0];
    }
  }

  /**
   * Fetch satellite indices for field
   */
  static async getSatelliteIndices(fieldId: string) {
    try {
      const response = await fetch(`${BASE_URL}/satellite/indices?fieldId=${fieldId}`);
      if (!response.ok) { throw new Error(`HTTP error ${response.status}`); }
      const json: any = await response.json();
      return json.data;
    } catch (error) {
      console.warn('[ApiClient] Satellite API fallback:', error);
      return null;
    }
  }

  /**
   * Fetch Soil Diagnostics & Recommendations
   */
  static async getSoilRecommendations(fieldId: string): Promise<SoilRecommendation[]> {
    try {
      const response = await fetch(`${BASE_URL}/soil/recommendations/${fieldId}`);
      if (!response.ok) { throw new Error(`HTTP error ${response.status}`); }
      const json: any = await response.json();
      return json.data;
    } catch (error) {
      console.warn('[ApiClient] Soil recommendations fallback:', error);
      return SOIL_CROP_RECOMMENDATIONS;
    }
  }

  /**
   * Fetch Weather & Smart Irrigation Advisory
   */
  static async getWeatherAdvisory(fieldId: string) {
    try {
      const response = await fetch(`${BASE_URL}/weather/advisory/${fieldId}`);
      if (!response.ok) { throw new Error(`HTTP error ${response.status}`); }
      const json: any = await response.json();
      return json.data;
    } catch (error) {
      console.warn('[ApiClient] Weather advisory fallback:', error);
      return null;
    }
  }

  /**
   * Farmer Login → returns full response object
   */
  static async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json: any = await response.json();
      return json;
    } catch (error) {
      console.warn('[ApiClient] Auth login fallback:', error);
      return {
        success: true,
        data: {
          token: 'mock_token_offline',
          farmer: {
            id: 'farmer-01',
            name: 'John Farmer',
            email,
            farmName: 'Central Agro Valley',
            totalFieldsCount: 3,
            totalAcres: 167.4,
            unreadNotifications: 2,
          },
        },
      };
    }
  }

  /**
   * Farmer Signup → returns full response object
   */
  static async signup(name: string, email: string, farmName: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, farmName }),
      });
      const json: any = await response.json();
      return json;
    } catch (error) {
      console.warn('[ApiClient] Signup fallback:', error);
      return {
        success: true,
        data: {
          token: 'mock_token_signup',
          farmer: {
            id: `farmer-${Date.now()}`,
            name,
            email,
            farmName: farmName || 'Green Horizons Field',
            totalFieldsCount: 0,
            totalAcres: 0,
            unreadNotifications: 0,
          },
        },
      };
    }
  }

  /**
   * Get farmer profile by token
   */
  static async getProfile(token: string): Promise<ProfileResponse | null> {
    try {
      const response = await fetch(`${BASE_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json: any = await response.json();
      return json;
    } catch (error) {
      console.warn('[ApiClient] Profile fetch fallback:', error);
      return null;
    }
  }
}
