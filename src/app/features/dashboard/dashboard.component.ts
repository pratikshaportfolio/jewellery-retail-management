import { Component } from '@angular/core';

interface DashboardStat {
  label: string;
  value: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly stats: ReadonlyArray<DashboardStat> = [
    { label: 'Total Retailers', value: 12 },
    { label: 'Total Branches', value: 28 },
    { label: 'Total Products', value: 150 },
    { label: 'Active Retailers', value: 10 }
  ];
}