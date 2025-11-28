import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ProfesseurService } from './professeur.service';

@Controller('professeur')
export class ProfesseurController {
  constructor(private readonly professeurService: ProfesseurService) {}

  @Get()
  findAll() {
    return this.professeurService.findAll();
  }

  @Get('dashboard')
  getDashboard() {
    return this.professeurService.getDashboard();
  }

  @Get('classes')
  getClasses() {
    return this.professeurService.getClasses();
  }

  @Get('eleves')
  getEleves() {
    return this.professeurService.getEleves();
  }

  @Get('notes')
  getNotes() {
    return this.professeurService.getNotes();
  }

  @Get('presences')
  getPresences() {
    return this.professeurService.getPresences();
  }

  @Post('presences')
  savePresences(@Body() presenceData: any) {
    return this.professeurService.savePresences(presenceData);
  }

  @Post('notes')
  saveNotes(@Body() notesData: any) {
    return this.professeurService.saveNotes(notesData);
  }
}
