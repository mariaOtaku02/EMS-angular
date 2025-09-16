import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee.model';
import { Leave } from '../../models/leave.model';
import { EmployeeService } from '../../services/employee.service';
import { LeaveService } from '../../services/leave.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']
})
export class EmployeeComponent implements OnInit {
  employee: Employee = {} as Employee;
  leaves: Leave[] = [];
  selectedTab = 'profile';

  newLeave: Leave = {
    startDate: null,
    endDate: null,
    reason: '',
    status: 'PENDING'
  };

  constructor(
    private employeeService: EmployeeService,
    private leaveService: LeaveService
  ) {}

  ngOnInit(): void {
    this.loadEmployeeData();
    this.loadLeaves();
  }

  loadEmployeeData() {
    const employeeId = 1;
    this.employeeService.getEmployee(employeeId).subscribe(
      (employee: Employee) => {
        this.employee = employee;
      },
      (error: any) => {
        console.error('Error loading employee data:', error);
      }
    );
  }

  loadLeaves() {
    const employeeId = 1;
    this.leaveService.getEmployeeLeaves(employeeId).subscribe(
      (leaves: Leave[]) => {
        this.leaves = leaves;
      },
      (error: any) => {
        console.error('Error loading leaves:', error);
      }
    );
  }

  selectTab(tab: string) {
    this.selectedTab = tab;
  }

  applyForLeave() {
    if (
      this.newLeave.startDate &&
      this.newLeave.endDate &&
      this.newLeave.reason.trim()
    ) {
      this.leaveService.applyForLeave(this.newLeave).subscribe(
        () => {
          this.loadLeaves();
          this.newLeave = {
            startDate: null,
            endDate: null,
            reason: '',
            status: 'PENDING'
          };
        },
        (error: any) => {
          console.error('Error applying for leave:', error);
        }
      );
    } else {
      alert('Please fill all required fields.');
    }
  }
}
