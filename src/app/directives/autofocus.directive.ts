import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
  standalone: true,
})
export class AutofocusDirective {
  constructor() {
    const element = inject(ElementRef<HTMLElement>);
    afterNextRender(() => {
      element.nativeElement.focus();
    });
  }
}
