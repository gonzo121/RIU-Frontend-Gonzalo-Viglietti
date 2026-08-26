import { Component } from '@angular/core';
import { UppercaseDirective } from './uppercase.directive';
import { FormsModule } from '@angular/forms';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';


@Component({
  imports: [
    FormsModule,
    UppercaseDirective,
  ],
  template: `
    <input
      appUppercase
      [(ngModel)]="value"
    />
  `
})
class TestHostComponent{
  value = ''
}

describe('UppercaseDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;
  let input: HTMLInputElement;
  let directive: UppercaseDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();

    const debugElement = fixture.debugElement.query(
      By.directive(UppercaseDirective)
    );

    input = debugElement.nativeElement;
    directive = debugElement.injector.get(UppercaseDirective);
  });

  it('should create the directive', () => {
    expect(directive).toBeTruthy();
  });

  it('should conver input value to uppercase', () => {
    input.value = 'batman';

    directive.onInput();

    expect(input.value).toBe('BATMAN');
  });

  it('should update form control with uppercase value', () => {
    input.value = 'superman';

    directive.onInput();

    expect(component.value).toBe('SUPERMAN');
  })
});
