import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto, RegisterDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(loginDto: LoginDto) {
    // Logique de validation (mock pour l'instant)
    const user = {
      id: 1,
      email: loginDto.email,
      name: 'Marie Dubois',
      role: 'professeur'
    };

    const payload = { 
      sub: user.id, 
      email: user.email, 
      name: user.name, 
      role: user.role 
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: user,
      expiresIn: '24h'
    };
  }

  async register(registerDto: RegisterDto) {
    // Logique d'inscription (mock pour l'instant)
    return {
      message: 'Utilisateur créé avec succès',
      user: registerDto
    };
  }

  async validateToken(token: string) {
    try {
      const payload = this.jwtService.verify(token);
      return payload;
    } catch (error) {
      return null;
    }
  }
}
