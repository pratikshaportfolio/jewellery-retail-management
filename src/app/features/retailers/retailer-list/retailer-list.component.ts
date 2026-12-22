import { Component } from '@angular/core';
import { Retailer } from '../../../core/models/retailer.model';

@Component({
  selector: 'app-retailer-list',
  standalone: true,
  imports: [],
  templateUrl: './retailer-list.component.html',
  styleUrl: './retailer-list.component.scss'
})
export class RetailerListComponent {
  readonly retailers: ReadonlyArray<Retailer> = [
    {
      id: 1,
      name: 'Royal Jewellers',
      email: 'royal@example.com',
      phone: '9876500001',
      city: 'Nagpur',
      status: 'active'
    },
    {
      id: 2,
      name: 'Shree Gold',
      email: 'shree@example.com',
      phone: '9876500002',
      city: 'Pune',
      status: 'active'
    },
    {
      id: 3,
      name: 'Diamond Palace',
      email: 'diamond@example.com',
      phone: '9876500003',
      city: 'Mumbai',
      status: 'inactive'
    }
  ];
}