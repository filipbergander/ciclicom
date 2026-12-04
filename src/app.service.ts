import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getApiInfo() {
    return {
      name: 'Ciclicom REST API',
      status: 'Online',
      description: 'Företag med lagersystem som hanterarcykelprodukter, kategorier och sin personal.',
      authNote: 'Alla endpoints utom login och logout kräver en giltig JWT-cookie.',
      endpoints: {
        "Autentisering": [
          'POST /auth/login',
          'POST /auth/logout',
          'GET /auth/profile',
        ],
        "Cykelprodukter": [
          'GET /cycling-products',
          'GET /cycling-products/:id',
          'POST /cycling-products',
          'PUT /cycling-products/:id',
          'DELETE /cycling-products/:id (Admin)',
        ],
        "Kategorier": [
          'GET /categories',
          'POST /categories',
          'PUT /categories/:id',
          'DELETE /categories/:id (Admin)',
        ],
        "Användare": [
          'GET /users (Admin)',
          'GET /users/:id (Admin)',
          'POST /users (Admin)',
          'PUT /users/:id (Admin)',
          'DELETE /users/:id (Admin)',
        ],
      },
    };
  }
}