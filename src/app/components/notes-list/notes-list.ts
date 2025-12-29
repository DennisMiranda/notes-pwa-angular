import { Component, input } from '@angular/core';
import { Note as NoteModel } from '../../models/note.model';
import { Note } from '../note/note';

@Component({
  selector: 'app-notes-list',
  imports: [Note],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.css',
})
export class NotesList {
  notes = input.required<NoteModel[]>();
}
