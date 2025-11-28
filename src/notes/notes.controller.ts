import { Controller, Get } from '@nestjs/common';

@Controller('notes')
export class NotesController {
  @Get()
  findAll() {
    return { message: "Notes endpoint" };
  }
}
