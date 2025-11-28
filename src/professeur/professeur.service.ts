import { Injectable } from '@nestjs/common';

@Injectable()
export class ProfesseurService {
  // Données mock pour commencer (seront remplacées par une vraie BDD)
  private professeurData = {
    name: "Marie Dubois",
    role: "Professeur de Mathématiques",
    classes: ["3ème A", "3ème B", "4ème C"],
    studentsCount: 78,
    todayClasses: 4,
    pendingNotes: 12,
    attendanceRate: 92,
    averageGrade: 14.5
  };

  private classes = [
    {
      id: "CL001",
      name: "3ème A",
      level: "Troisième",
      studentsCount: 26,
      schedule: "Lundi 8h-11h, Mercredi 14h-17h",
      room: "Salle 101",
      subjects: ["Mathématiques", "Physique"],
      progress: {
        notes: 85,
        presences: 92,
        evaluations: 78
      }
    },
    {
      id: "CL002", 
      name: "3ème B",
      level: "Troisième",
      studentsCount: 24,
      schedule: "Mardi 8h-11h, Jeudi 14h-17h",
      room: "Salle 102",
      subjects: ["Mathématiques"],
      progress: {
        notes: 72,
        presences: 88,
        evaluations: 65
      }
    },
    {
      id: "CL003",
      name: "4ème C", 
      level: "Quatrième",
      studentsCount: 28,
      schedule: "Lundi 14h-17h, Vendredi 8h-11h",
      room: "Salle 103",
      subjects: ["Mathématiques", "Sciences"],
      progress: {
        notes: 90,
        presences: 95,
        evaluations: 82
      }
    }
  ];

  private eleves = [
    {
      id: "STU001",
      name: "Alice Martin",
      class: "3ème A",
      email: "alice.martin@ecole.fr",
      average: 15.2,
      attendanceRate: 95,
      behavior: "Excellent"
    },
    {
      id: "STU002",
      name: "Bob Bernard",
      class: "3ème A",
      email: "bob.bernard@ecole.fr",
      average: 12.8,
      attendanceRate: 88,
      behavior: "Bon"
    }
  ];

  private notes = [
    {
      id: "NOTE001",
      studentName: "Alice Martin",
      class: "3ème A",
      subject: "Mathématiques",
      evaluation: "Contrôle n°3 - Équations",
      date: "2025-11-20",
      note: 16.5,
      coefficient: 2
    }
  ];

  private presences = [
    {
      id: "PRES001",
      studentName: "Alice Martin",
      class: "3ème A",
      date: "2025-11-27",
      timeSlot: "8h00-10h00",
      subject: "Mathématiques",
      status: "present"
    }
  ];

  private activities = [
    { type: "note", message: "Notes de 3ème A à valider", time: "2h" },
    { type: "presence", message: "Présences du matin enregistrées", time: "3h" },
    { type: "message", message: "Nouveau message du directeur", time: "5h" }
  ];

  findAll() {
    return {
      message: "API Professeur fonctionnelle",
      endpoints: [
        "GET /professeur/dashboard",
        "GET /professeur/classes",
        "GET /professeur/eleves",
        "GET /professeur/notes",
        "GET /professeur/presences",
        "POST /professeur/presences",
        "POST /professeur/notes"
      ]
    };
  }

  getDashboard() {
    return {
      ...this.professeurData,
      recentActivities: this.activities,
      todaySchedule: [
        { time: "8h00", class: "3ème A", subject: "Mathématiques", room: "Salle 101" },
        { time: "9h30", class: "3ème B", subject: "Mathématiques", room: "Salle 102" },
        { time: "11h00", class: "4ème C", subject: "Mathématiques", room: "Salle 103" },
        { time: "14h00", class: "3ème A", subject: "Mathématiques", room: "Salle 101" },
      ]
    };
  }

  getClasses() {
    return this.classes;
  }

  getEleves() {
    return this.eleves;
  }

  getNotes() {
    return this.notes;
  }

  getPresences() {
    return this.presences;
  }

  savePresences(presenceData: any) {
    // Simuler la sauvegarde
    const newPresence = {
      id: `PRES${Date.now()}`,
      ...presenceData,
      savedAt: new Date().toISOString()
    };
    this.presences.push(newPresence);
    
    // Ajouter une activité récente
    this.activities.unshift({
      type: "presence",
      message: `Présences enregistrées pour ${presenceData.className}`,
      time: "quelques secondes"
    });

    return { success: true, message: "Présences enregistrées avec succès", data: newPresence };
  }

  saveNotes(notesData: any) {
    // Simuler la sauvegarde
    const newNote = {
      id: `NOTE${Date.now()}`,
      ...notesData,
      savedAt: new Date().toISOString()
    };
    this.notes.push(newNote);
    
    // Ajouter une activité récente
    this.activities.unshift({
      type: "note",
      message: `Notes saisies pour ${notesData.className}`,
      time: "quelques secondes"
    });

    return { success: true, message: "Notes enregistrées avec succès", data: newNote };
  }
}
