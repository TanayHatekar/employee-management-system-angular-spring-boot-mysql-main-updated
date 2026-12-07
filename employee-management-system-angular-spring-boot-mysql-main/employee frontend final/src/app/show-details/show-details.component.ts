
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-show-details',
  templateUrl: './show-details.component.html',
  styleUrls: ['./show-details.component.css']
})
export class ShowDetailsComponent implements OnInit {

  id: number = 0;
  employee!: Employee;

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private router: Router,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.params['id']);

    this.employee = new Employee();

    this.employeeService.getEmployeeById(this.id).subscribe({
      next: (data) => {
        this.employee = data;
      },
      error: (error) => {
        console.error('Unable to load employee details:', error);
        alert('Unable to load employee details.');
      }
    });
  }

  get isAdmin(): boolean {
    return this.auth.isAdmin();
  }

  updateEmployee(): void {
    if (!this.isAdmin) {
      alert('Only administrators can update employee records.');
      return;
    }

    this.router.navigate(['/updating-by-id', this.employee.id]);
  }

  goBack(): void {
    this.router.navigate(['/show-all-employees']);
  }
}
