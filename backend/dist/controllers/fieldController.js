"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldController = exports.FIELDS_DATA_STORE = void 0;
// In-Memory Database for Cultivated Fields
exports.FIELDS_DATA_STORE = [
    {
        id: 'field-a1',
        farmerId: 'farmer-01',
        name: 'Golden Harvest Field A1',
        code: 'Field A1',
        cropType: 'Wheat Field',
        cropEmoji: '🌾',
        areaAcres: 2.4,
        locationName: '23.8103° N | 90.4125° E',
        centerCoordinates: { lat: 23.8103, lng: 90.4125 },
        boundary: {
            type: 'Polygon',
            coordinates: [
                [
                    [90.4110, 23.8095],
                    [90.4140, 23.8095],
                    [90.4138, 23.8115],
                    [90.4108, 23.8112],
                    [90.4110, 23.8095],
                ],
            ],
        },
        healthStatus: 'optimal',
        healthScore: 96,
        soilQuality: 88,
        soilMoisture: 82,
        pestRisk: 10,
        temperatureC: 20,
        windSpeedKmh: 6.2,
        pressureHpa: 450,
        activitiesCount: 4,
        statusLabel: 'Ready for Harvest',
        satelliteLastUpdated: 'Sentinel-2 • 2h ago',
        satelliteSource: 'Sentinel-2',
        subSectors: [
            { id: 'sec-01', name: 'Spring Tulip Fields', location: 'Sector 05, North Farm', healthScore: 94, status: 'optimal' },
            { id: 'sec-02', name: 'West Wheat Zone', location: 'Sector 02, Central Ridge', healthScore: 96, status: 'optimal' },
            { id: 'sec-03', name: 'Lower Drainage Basin', location: 'Sector 08, South Slope', healthScore: 81, status: 'warning' },
        ],
    },
    {
        id: 'north-field-alpha',
        farmerId: 'farmer-01',
        name: 'North Field Alpha',
        code: 'Sector Alpha',
        cropType: 'Soybeans',
        cropEmoji: '🌱',
        areaAcres: 120,
        locationName: '41.8781° N | 87.6298° W',
        centerCoordinates: { lat: 41.8781, lng: -87.6298 },
        boundary: {
            type: 'Polygon',
            coordinates: [
                [
                    [-87.6320, 41.8760],
                    [-87.6275, 41.8760],
                    [-87.6278, 41.8805],
                    [-87.6322, 41.8800],
                    [-87.6320, 41.8760],
                ],
            ],
        },
        healthStatus: 'optimal',
        healthScore: 92,
        soilQuality: 85,
        soilMoisture: 68,
        pestRisk: 14,
        temperatureC: 24,
        windSpeedKmh: 8.5,
        pressureHpa: 1016,
        activitiesCount: 2,
        statusLabel: 'Optimal Growth',
        satelliteLastUpdated: 'NASA GIBS • 4h ago',
        satelliteSource: 'NASA GIBS',
        subSectors: [
            { id: 'sec-a1', name: 'Soybean Block East', location: 'Plot 12, Alpha Valley', healthScore: 93, status: 'optimal' },
            { id: 'sec-a2', name: 'Soybean Block West', location: 'Plot 14, Alpha Valley', healthScore: 90, status: 'optimal' },
        ],
    },
    {
        id: 'sunrise-rice-field-g2',
        farmerId: 'farmer-01',
        name: 'Sunrise Rice Field G2',
        code: 'Field G2',
        cropType: 'Basmati Rice',
        cropEmoji: '🌾',
        areaAcres: 45,
        locationName: '22.3569° N | 91.7832° E',
        centerCoordinates: { lat: 22.3569, lng: 91.7832 },
        boundary: {
            type: 'Polygon',
            coordinates: [
                [
                    [91.7810, 22.3550],
                    [91.7855, 22.3552],
                    [91.7850, 22.3585],
                    [91.7808, 22.3582],
                    [91.7810, 22.3550],
                ],
            ],
        },
        healthStatus: 'warning',
        healthScore: 74,
        soilQuality: 79,
        soilMoisture: 48,
        pestRisk: 28,
        temperatureC: 28,
        windSpeedKmh: 12.0,
        pressureHpa: 1008,
        activitiesCount: 6,
        statusLabel: 'Irrigation Required',
        satelliteLastUpdated: 'Sentinel-2 • 1d ago',
        satelliteSource: 'Sentinel-2',
        subSectors: [
            { id: 'sec-g1', name: 'Lower Paddy Block 1', location: 'Sector 01, G2 Basin', healthScore: 72, status: 'warning' },
            { id: 'sec-g2', name: 'Canal Border Sector', location: 'Sector 04, G2 Basin', healthScore: 76, status: 'warning' },
        ],
    },
];
class FieldController {
    static getAllFields(req, res) {
        const response = {
            success: true,
            data: exports.FIELDS_DATA_STORE,
            meta: {
                timestamp: new Date().toISOString(),
                version: '1.0.0',
            },
        };
        res.json(response);
    }
    static getFieldById(req, res) {
        const { id } = req.params;
        const field = exports.FIELDS_DATA_STORE.find(f => f.id === id);
        if (!field) {
            res.status(404).json({
                success: false,
                message: `Field with ID '${id}' not found`,
                data: null,
            });
            return;
        }
        res.json({
            success: true,
            data: field,
        });
    }
    static createField(req, res) {
        const { name, cropType, areaAcres, coordinates } = req.body;
        const newField = {
            id: `field-${Date.now()}`,
            farmerId: 'farmer-01',
            name: name || 'New Cultivated Parcel',
            code: `Parcel-${exports.FIELDS_DATA_STORE.length + 1}`,
            cropType: cropType || 'Wheat',
            cropEmoji: '🌾',
            areaAcres: Number(areaAcres) || 10,
            locationName: coordinates ? `${coordinates.lat.toFixed(4)}° N | ${coordinates.lng.toFixed(4)}° E` : '23.8103° N | 90.4125° E',
            centerCoordinates: coordinates || { lat: 23.8103, lng: 90.4125 },
            boundary: {
                type: 'Polygon',
                coordinates: [
                    [
                        [90.4110, 23.8095],
                        [90.4140, 23.8095],
                        [90.4138, 23.8115],
                        [90.4108, 23.8112],
                        [90.4110, 23.8095],
                    ],
                ],
            },
            healthStatus: 'optimal',
            healthScore: 90,
            soilQuality: 85,
            soilMoisture: 75,
            pestRisk: 12,
            temperatureC: 22,
            windSpeedKmh: 7.0,
            pressureHpa: 1013,
            activitiesCount: 1,
            statusLabel: 'Optimal Growth',
            satelliteLastUpdated: 'Sentinel-2 • Just now',
            satelliteSource: 'Sentinel-2',
            subSectors: [],
        };
        exports.FIELDS_DATA_STORE.push(newField);
        res.status(201).json({
            success: true,
            message: 'Cultivated field created successfully',
            data: newField,
        });
    }
}
exports.FieldController = FieldController;
