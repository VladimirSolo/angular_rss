import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FilmCardComponent } from '../../components/film-card/film-card.component';
import { AutofocusDirective } from '../../directives/autofocus.directive';
import { FilmService } from '../../services/film.service';
import { BreadcrumbService } from '../../services/breadcrumb.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FilmCardComponent, AutofocusDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private readonly filmService = inject(FilmService);
  private readonly breadcrumbService = inject(BreadcrumbService);

  readonly searchQuery = signal('');

  readonly filteredFilms = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.filmService.allFilms();
    return this.filmService.allFilms().filter((f) =>
      f.title.toLowerCase().includes(query)
    );
  });

  ngOnInit(): void {
    this.breadcrumbService.set([{ label: 'Home' }]);
  }

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  onFavoriteToggle(id: number): void {
    this.filmService.toggleFavorite(id);
  }
}
