import { Component, computed, effect, inject, input, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DurationPipe } from '../../pipes/duration.pipe';
import { FilmService } from '../../services/film.service';
import { BreadcrumbService } from '../../services/breadcrumb.service';

@Component({
  selector: 'app-film-details',
  standalone: true,
  imports: [RouterLink, DurationPipe],
  templateUrl: './film-details.component.html',
  styleUrl: './film-details.component.scss',
})
export class FilmDetailsComponent {
  private readonly filmService = inject(FilmService);
  private readonly breadcrumbService = inject(BreadcrumbService);

  readonly id = input.required<string>();

  readonly film = computed(() => this.filmService.getById(this.id()));

  constructor() {
    effect(() => {
      const f = this.film();
      if (f) {
        untracked(() =>
          this.breadcrumbService.set([
            { label: 'Home', path: '/' },
            { label: f.title },
          ])
        );
      }
    });
  }

  toggleFavorite(id: number): void {
    this.filmService.toggleFavorite(id);
  }
}
