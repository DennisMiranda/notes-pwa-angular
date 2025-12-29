import { effect, Injectable, signal } from '@angular/core';
import { Note } from '../models/note.model';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private readonly STORAGE_KEY = 'notes';

  notes = signal<Note[]>([]);

  constructor() {
    this.notes.set(this.readFromStorage());

    // Save notes to storage when notes change
    effect(() => {
      this.saveToStorage(this.notes());
    });
  }

  add(title: string, description: string): void {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      createdAt: Date.now(),
    };

    this.notes.update((notes) => [newNote, ...notes]);
  }

  delete(id: string): void {
    this.notes.update((prevNotes) => prevNotes.filter((note) => note.id !== id));
  }

  private readFromStorage(): Note[] {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
    } catch {
      console.error('Error al leer las notas del almacenamiento');
      return [];
    }
  }

  private saveToStorage(notes: Note[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(notes));
  }
}
