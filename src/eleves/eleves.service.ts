import { Injectable } from '@nestjs/common';

@Injectable()
export class ElevesService {
  findAll() {
    return { message: "Eleves service" };
  }
}
