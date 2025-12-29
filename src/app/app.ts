import { Component, inject } from '@angular/core';
import { Header } from './components/header/header';
import { NoteForm } from './components/note-form/note-form';
import { NotesList } from './components/notes-list/notes-list';
import { NotesService } from './services/notes';

@Component({
  selector: 'app-root',
  imports: [Header, NoteForm, NotesList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppNotes {
  notesService = inject(NotesService);

  notes = this.notesService.notes;
}
