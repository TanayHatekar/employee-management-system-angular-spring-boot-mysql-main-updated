
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];
  EnteredID!: number;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.getEmployees();
  }

  // Check whether the logged-in user is an ADMIN
  get isAdmin(): boolean {
    return this.auth.isAdmin();
  }

  goToEmployee(): void {
    if (!this.EnteredID || this.EnteredID <= 0) {
      alert('Please enter a valid Employee ID.');
      return;
    }

    this.router.navigate(['details-of-employee', this.EnteredID]);
  }

  getEmployees(): void {
    this.employeeService.getEmployeesList().subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: (error) => {
        console.error('Employee API error:', error);
      }
    });
  }

  updateEmployee(id: number): void {
    if (!this.isAdmin) {
      alert('Only administrators can update employee records.');
      return;
    }

    this.router.navigate(['updating-by-id', id]);
  }

  deleteEmployee(id: number): void {
    if (!this.isAdmin) {
      alert('Only administrators can delete employee records.');
      return;
    }

    if (confirm('Are you sure you want to delete Employee ID: ' + id + '?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: (data) => {
          console.log(data);
          alert('Employee deleted successfully.');
          this.getEmployees();
        },
        error: (error) => {
          console.error('Delete employee error:', error);
          alert('Unable to delete employee.');
        }
      });
    }
  }

  detailsOfEmployee(id: number): void {
    this.router.navigate(['details-of-employee', id]);
  }
}
