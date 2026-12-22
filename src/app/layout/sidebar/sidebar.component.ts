import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavigationItem {
  label: string;
  route: string;
  enabled: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  readonly navigationItems: NavigationItem[] = [
    { label: 'Dashboard', route: '/dashboard', enabled: true },
    { label: 'Retailers', route: '/retailers', enabled: true },
    { label: 'Branches', route: '/branches', enabled: false },
    { label: 'Products', route: '/products', enabled: false },
    { label: 'Reports', route: '/reports', enabled: false }
  ];
}