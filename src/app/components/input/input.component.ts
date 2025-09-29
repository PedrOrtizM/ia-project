import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  @Input() public label: string | undefined;
  @Input() public placeholder: string | undefined;
  @Input() public type: string = 'text';
  @Input() public name: string | undefined;
  @Input() public id: string | undefined;
  @Input() public autocomplete: string | undefined;
  @Input() public required: boolean = false;
  @Input() public errorMessage: string | null = null;

  public isDisabled: boolean = false;
  public innerValue: string = '';

  public onChange: (value: string) => void = () => {};
  public onTouched: () => void = () => {};

  public writeValue(value: string): void {
    this.innerValue = value ?? '';
  }

  public registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  public handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.innerValue = target.value;
    this.onChange(this.innerValue);
  }

  public handleBlur(): void {
    this.onTouched();
  }

  public get describedById(): string | null {
    const base = (this.id || this.name || 'input').toString();
    return this.errorMessage ? `${base}-error` : null;
  }
}


