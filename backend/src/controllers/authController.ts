/**
 * GreenScan AI – Authentication & Profile Controller
 */
import { Request, Response } from 'express';

export class AuthController {
  static login(req: Request, res: Response): void {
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

  static signup(req: Request, res: Response): void {
    const { name, email, farmName } = req.body;

    res.status(201).json({
      success: true,
      message: 'Farmer registered successfully',
      data: {
        token: 'greenscan_jwt_session_token_farmer_new',
        farmer: {
          id: `farmer-${Date.now()}`,
          name: name || 'New Farmer',
          email: email,
          farmName: farmName || 'Green Horizons Field',
          totalFieldsCount: 0,
          totalAcres: 0,
          unreadNotifications: 0,
        },
      },
    });
  }
}
