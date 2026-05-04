import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Film } from '../../models/film.model';

@Component({
  selector: 'app-film-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './film-card.component.html',
  styleUrl: './film-card.component.scss',
})
export class FilmCardComponent {
  readonly film = input.required<Film>();
  readonly favoriteToggle = output<number>();

  onFavoriteClick(event: Event): void {
    event.stopPropagation();
    this.favoriteToggle.emit(this.film().id);
  }
}
