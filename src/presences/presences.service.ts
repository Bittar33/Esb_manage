import { Injectable } from '@nestjs/common';

@Injectable()
export class PresencesService {
  findAll() {
    return { message: "Presences service" };
  }
}
