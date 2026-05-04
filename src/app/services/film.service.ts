import { Injectable, computed, signal } from '@angular/core';
import { Film } from '../models/film.model';
import { FILMS } from '../data/films.data';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private readonly films = signal<Film[]>(FILMS);

  readonly allFilms = this.films.asReadonly();

  readonly favorites = computed(() => this.films().filter((film) => film.favorite));

  getById(id: string | number): Film | undefined {
    return this.films().find((film) => film.id === Number(id));
  }

  toggleFavorite(id: number): void {
    this.films.update((films) =>
      films.map((film) => (film.id === id ? { ...film, favorite: !film.favorite } : film))
    );
  }
}
