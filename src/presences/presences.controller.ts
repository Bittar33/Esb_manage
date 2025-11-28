import { Controller, Get } from '@nestjs/common';

@Controller('presences')
export class PresencesController {
  @Get()
  findAll() {
    return { message: "Presences endpoint" };
  }
}
