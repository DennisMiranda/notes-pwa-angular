import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../services/notes';

@Component({
  selector: 'app-note-form',
  imports: [FormsModule],
  templateUrl: './note-form.html',
  styleUrl: './note-form.css',
})
export class NoteForm {
  notesService = inject(NotesService);

  title = '';
  description = '';

  submit() {
    if (!this.description.trim()) return;

    this.notesService.add(this.title, this.description);

    this.title = '';
    this.description = '';
  }
}
