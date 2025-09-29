import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() public type: 'button' | 'submit' | 'reset' = 'button';
  @Input() public disabled: boolean = false;
  @Input() public loading: boolean = false;
  @Input() public label: string = '';

  @Output() public onClick = new EventEmitter<Event>();

  public handleClick(event: Event): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      return;
    }
    this.onClick.emit(event);
  }
}


