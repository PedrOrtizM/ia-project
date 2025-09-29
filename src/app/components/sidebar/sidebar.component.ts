import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  @Input() public open: boolean = false;
  @Input() public items: Array<{ label: string; href: string; icon?: string }>|null = null;
  @Input() public activeHref: string | null = null;
  @Output() public itemSelected = new EventEmitter<string>();
  @Output() public requestClose = new EventEmitter<void>();

  public handleItemClick(href: string): void {
    this.itemSelected.emit(href);
    this.requestClose.emit();
  }
}
