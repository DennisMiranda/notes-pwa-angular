import { Component, inject, input } from '@angular/core';
import { LucideAngularModule, Trash } from 'lucide-angular';
import { Note as NoteModel } from '../../models/note.model';
import { NotesService } from '../../services/notes';

@Component({
  selector: 'app-note',
  imports: [LucideAngularModule],
  templateUrl: './note.html',
  styleUrl: './note.css',
})
export class Note {
  note = input.required<NoteModel>();
  delete = Trash;

  notesService = inject(NotesService);

  deleteNote() {
    this.notesService.delete(this.note().id);
  }
}
