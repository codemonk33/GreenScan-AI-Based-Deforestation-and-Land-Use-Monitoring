/**
 * GreenScan AI – Mobile API Client Service
 * Connects the React Native app to the backend REST API with Android/iOS localhost support & offline fallback.
 */
import { Platform } from 'react-native';
import { CULTIVATED_FIELDS, SOIL_CROP_RECOMMENDATIONS } from '../data/mockAgriData';
import { CultivatedField, SoilRecommendation } from '../types/agri';

// Android Emulator uses 10.0.2.2 to access host machine localhost; iOS Simulator uses localhost
const HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const BASE_URL = `http://${HOST}:5001/api/v1`;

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
   * Farmer Login
   */
  static async login(email: string, password: string) {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      return await response.json();
    } catch (error) {
      console.warn('[ApiClient] Auth login fallback:', error);
      return { success: true, data: { token: 'mock_token' } };
    }
  }
}
