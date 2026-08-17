"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
class AuthController {
    static login(req, res) {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({
                success: false,
                message: 'Email and password are required',
            });
            return;
        }
        res.json({
            success: true,
            message: 'Farmer authenticated successfully',
            data: {
                token: 'greenscan_jwt_session_token_farmer_01',
                farmer: {
                    id: 'farmer-01',
                    name: 'John Farmer',
                    email: email.toLowerCase(),
                    farmName: 'Central Agro Valley',
                    totalFieldsCount: 3,
                    totalAcres: 167.4,
                    unreadNotifications: 2,
                },
            },
        });
    }
    static signup(req, res) {
        const { name, email, farmName } = req.body;
        if (!name || !email) {
            res.status(400).json({ success: false, message: 'Name and email are required' });
            return;
        }
        res.status(201).json({
            success: true,
            message: 'Farmer registered successfully',
            data: {
                token: `greenscan_jwt_${Date.now()}`,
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
        });
    }
    static getProfile(req, res) {
        // In production, decode JWT. Here we return a demo profile.
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ success: false, message: 'Authorization header required' });
            return;
        }
        res.json({
            success: true,
            data: {
                id: 'farmer-01',
                name: 'John Farmer',
                email: 'farmer@greenscanai.com',
                farmName: 'Central Agro Valley',
                totalFieldsCount: 3,
                totalAcres: 167.4,
                unreadNotifications: 2,
                memberSince: '2024-03-15',
                location: 'Punjab, India',
                certifications: ['Organic Certified', 'GAP Certified'],
            },
        });
    }
}
exports.AuthController = AuthController;
