import { Injectable } from '@nestjs/common';

@Injectable()
export class NotesService {
  findAll() {
    return { message: "Notes service" };
  }
}
