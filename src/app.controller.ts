import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return '🎓 ESB School Management API - Backend is running!';
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'ESB School Management Backend',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    };
  }

  @Get('api')
  getApiInfo() {
    return {
      message: 'ESB School Management API',
      version: '1.0.0',
      endpoints: [
        'GET /api/health',
        'GET /api/professeur/dashboard',
        'GET /api/professeur/classes',
        'GET /api/professeur/eleves',
        'GET /api/professeur/notes',
        'GET /api/professeur/presences',
        'POST /api/professeur/presences',
        'POST /api/professeur/notes'
      ],
      documentation: 'https://esb-school-management.railway.app/docs'
    };
  }
}
