import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Leave } from '../models/leave.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private apiUrl = `${environment.apiUrl}/leaves`;

  constructor(private http: HttpClient) {}

  getAllLeaves(): Observable<Leave[]> {
    return this.http.get<Leave[]>(this.apiUrl);
  }

  getLeaveById(id: number): Observable<Leave> {
    return this.http.get<Leave>(`${this.apiUrl}/${id}`);
  }

  getEmployeeLeaves(employeeId: number): Observable<Leave[]> {
    return this.http.get<Leave[]>(`${this.apiUrl}/employee/${employeeId}`);
  }

  createLeave(leave: Leave): Observable<Leave> {
    return this.http.post<Leave>(this.apiUrl, leave);
  }

  updateLeave(id: number, leave: Leave): Observable<Leave> {
    return this.http.put<Leave>(`${this.apiUrl}/${id}`, leave);
  }


  deleteLeave(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  approveLeave(id: number): Observable<Leave> {
    return this.http.patch<Leave>(`${this.apiUrl}/${id}/approve`, {});
  }

  rejectLeave(id: number): Observable<Leave> {
    return this.http.patch<Leave>(`${this.apiUrl}/${id}/reject`, {});
  }

  getLeavesByStatus(status: string): Observable<Leave[]> {
    const params = new HttpParams().set('status', status);
    return this.http.get<Leave[]>(`${this.apiUrl}/status`, { params });
  }

  getLeavesByDateRange(startDate: string, endDate: string): Observable<Leave[]> {
    const params = new HttpParams()
      .set('startDate', startDate)
      .set('endDate', endDate);
    return this.http.get<Leave[]>(`${this.apiUrl}/date-range`, { params });
  }
}
