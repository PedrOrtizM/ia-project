import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  @Input() public appName: string = '';
  @Input() public appSubtitle: string = '';
  @Input() public showSearch: boolean = false;
  @Input() public menuItems: Array<{ label: string; href: string }>|null = null;
  @Input() public userName: string = '';
  // Menús del header se controlan desde el sidebar/menu principal según Figma.
  // Dejamos solo emisión de toggle.

  @Output() public onToggleMenu = new EventEmitter<void>();
  @Output() public onSearch = new EventEmitter<string>();

  public isMobileMenuOpen: boolean = false;
  public searchQuery: string = '';
  // El header ya no controla menús locales.

  public toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    this.onToggleMenu.emit();
  }

  public submitSearch(event: Event): void {
    event.preventDefault();
    this.onSearch.emit(this.searchQuery);
  }

  // Métodos de menús eliminados según nueva arquitectura.
}


