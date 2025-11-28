import { Controller, Get } from '@nestjs/common';

@Controller('eleves')
export class ElevesController {
  @Get()
  findAll() {
    return { message: "Eleves endpoint" };
  }
}
