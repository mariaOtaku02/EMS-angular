import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { LeaveService } from '../../services/leave.service';
import { ManagerService } from '../../services/manager.service';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-admin',
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent implements OnInit {
  employees: Employee[] = [];
  leaves: any[] = [];
  managers: any[] = [];
  selectedTab = 'employees';

  constructor(
    private employeeService: EmployeeService,
    private leaveService: LeaveService,
    private managerService: ManagerService
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadLeaves();
    this.loadManagers();
  }

  loadEmployees() {
    this.employeeService.getAllEmployees().subscribe(
      (employees: Employee[]) => {
        this.employees = employees;
      },
      error => {
        console.error('Error loading employees:', error);
      }
    );
  }

  loadLeaves() {
    this.leaveService.getAllLeaves().subscribe(
      (leaves: any[]) => {
        this.leaves = leaves;
      },
      error => {
        console.error('Error loading leaves:', error);
      }
    );
  }

  loadManagers() {
    this.managerService.getAllManagers().subscribe(
      (managers: any[]) => {
        this.managers = managers;
      },
      error => {
        console.error('Error loading managers:', error);
      }
    );
  }

  selectTab(tab: string) {
    this.selectedTab = tab;
  }

  approveLeave(leaveId: number) {
    this.leaveService.approveLeave(leaveId).subscribe(
      () => {
        this.loadLeaves();
      },
      error => {
        console.error('Error approving leave:', error);
      }
    );
  }

  rejectLeave(leaveId: number) {
    this.leaveService.rejectLeave(leaveId).subscribe(
      () => {
        this.loadLeaves();
      },
      error => {
        console.error('Error rejecting leave:', error);
      }
    );
  }

  deleteEmployee(employeeId: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(employeeId).subscribe(
        () => {
          this.loadEmployees();
        },
        error => {
          console.error('Error deleting employee:', error);
        }
      );
    }
  }
}
