import { Injectable, signal } from '@angular/core';

export interface Breadcrumb {
  label: string;
  path?: string;
}

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  readonly crumbs = signal<Breadcrumb[]>([{ label: 'Home' }]);

  set(crumbs: Breadcrumb[]): void {
    this.crumbs.set(crumbs);
  }
}
