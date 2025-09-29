import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfoCardComponent } from '../components/info-card/info-card.component';
import { HeaderComponent } from '../components/header/header.component';
import { SidebarComponent } from '../components/sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, InfoCardComponent, HeaderComponent, SidebarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  public isSidebarOpen: boolean = true;
  public sidebarItems = [
    { label: 'Dashboard', href: '/dashboard', icon: 'assets/icons/dashboard.svg' },
    { label: 'Personas', href: '/personas', icon: 'assets/icons/people.svg' },
    { label: 'Turnos', href: '/turnos', icon: 'assets/icons/shifts.svg' },
    { label: 'Reportes', href: '/reportes', icon: 'assets/icons/reports.svg' },
  ];
  public activeHref: string = '/dashboard';
  public cards = [
    {
      title: 'Turnos Cubiertos',
      value: '92%',
      trendText: '+3% vs mes anterior',
      trendKind: 'positive' as const,
      variant: 'turnos-cubiertos' as const,
    },
    {
      title: 'Horas Extra',
      value: '156',
      trendText: '+8% vs semana anterior',
      trendKind: 'negative' as const,
      variant: 'horas-extra' as const,
    },
    {
      title: 'Ausencias',
      value: '8',
      trendText: '2 más que ayer',
      trendKind: 'negative' as const,
      variant: 'ausencias' as const,
    },
    {
      title: 'Trabajadores Activos',
      value: '24',
      trendText: '100% disponibilidad',
      trendKind: 'positive' as const,
      variant: 'trabajadores-activos' as const,
    },
    {
      title: 'Incidentes de Seguridad',
      value: '0',
      trendText: '30 días sin incidentes',
      trendKind: 'positive' as const,
      variant: 'incidentes-seguridad' as const,
    },
    {
      title: 'Productividad',
      value: '98%',
      trendText: 'Meta: 95%',
      trendKind: 'positive' as const,
      variant: 'productividad' as const,
    },
  ];
}
