# GreenScan AI Backend Service

Precision AgriTech & Multi-Spectral Satellite Intelligence Backend API.

---

## 🛰️ Architecture & Endpoints

### 1. Satellite & Multispectral Processing
* **`GET /api/v1/satellite/indices?fieldId=field-a1&mission=Sentinel-2`**
  * Fetches multispectral indices: **NDVI** (crop vigor), **NDWI** (canopy water stress), **NDRE** (red-edge chlorophyll), and **EVI**.
* **`POST /api/v1/satellite/calculate`**
  * Calculates custom indices on the fly given raw spectral band reflectances (`B02`, `B03`, `B04`, `B05`, `B08`, `B11`, `B12`).

### 2. Field & Cultivated Parcels
* **`GET /api/v1/fields`**
  * Returns all cultivated fields with GeoJSON polygon boundaries, current crop stage, soil moisture, and health scores.
* **`GET /api/v1/fields/:id`**
  * Returns detailed sub-sector breakdowns, activity logs, and coordinates for a single field.
* **`POST /api/v1/fields`**
  * Creates a new parcel with coordinates, crop selection, and acreage.

### 3. Soil & "What to Grow" AI Engine
* **`GET /api/v1/soil/analysis/:fieldId`**
  * Returns soil chemistry metrics (N, P, K, pH, moisture %, organic matter %, texture, fertility score, and grade).
* **`GET /api/v1/soil/recommendations/:fieldId`**
  * Evaluates multi-factor suitability and returns ranked crop recommendations, projected yield per acre, estimated revenue, and fertilizer schedules.

### 4. Agro-Meteorology & Smart Irrigation
* **`GET /api/v1/weather/advisory/:fieldId`**
  * Computes FAO-56 Penman-Monteith Reference Evapotranspiration (\(ET_0\)), daily crop water demand (\(ET_c = K_c \times ET_0\)), and irrigation water volume requirements in Liters/Acre.

### 5. Farmer Authentication
* **`POST /api/v1/auth/login`**
* **`POST /api/v1/auth/signup`**

---

## 🚀 Running the Backend

```bash
cd backend
npm install
npm run dev
```
Server starts on `http://localhost:5001`.
Health check: `http://localhost:5001/health`.
