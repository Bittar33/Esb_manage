import { Injectable } from '@nestjs/common';

@Injectable()
export class ClassesService {
  findAll() {
    return { message: "Classes service" };
  }
}
