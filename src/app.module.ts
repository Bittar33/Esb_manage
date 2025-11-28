import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProfesseurModule } from './professeur/professeur.module';
import { ClassesModule } from './classes/classes.module';
import { ElevesModule } from './eleves/eleves.module';
import { NotesModule } from './notes/notes.module';
import { PresencesModule } from './presences/presences.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [AuthModule, ProfesseurModule, ClassesModule, ElevesModule, NotesModule, PresencesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
