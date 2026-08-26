import { Directive, ElementRef, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appUppercase]',
  host: {
    '[style.text-transform]': '"uppercase"',
    '(input)': 'onInput()',
  }
})
export class UppercaseDirective {
  private readonly elementRef = inject(ElementRef<HTMLInputElement>);
  private readonly ngControl = inject(NgControl, {
    optional: true,
    self: true,
  });

  onInput(): void {
    const uppercaseValue = this.elementRef.nativeElement.value.toUpperCase();

    this.elementRef.nativeElement.value = uppercaseValue;

    this.ngControl?.control?.setValue(uppercaseValue, {
      emitEvent: false,
    })
  }

}
