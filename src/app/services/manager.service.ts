import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Manager } from '../models/manager.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ManagerService {
  private apiUrl = `${environment.apiUrl}/managers`;

  constructor(private http: HttpClient) { }

  getAllManagers(): Observable<Manager[]> {
    return this.http.get<Manager[]>(this.apiUrl);
  }

  getManagerById(id: number): Observable<Manager> {
    return this.http.get<Manager>(`${this.apiUrl}/${id}`);
  }

  createManager(manager: Manager): Observable<Manager> {
    return this.http.post<Manager>(this.apiUrl, manager);
  }

  updateManager(id: number, manager: Manager): Observable<Manager> {
    return this.http.put<Manager>(`${this.apiUrl}/${id}`, manager);
  }

  deleteManager(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getManagersByDepartment(department: string): Observable<Manager[]> {
    const params = new HttpParams().set('department', department);
    return this.http.get<Manager[]>(`${this.apiUrl}/department`, { params });
  }

  getManagerEmployees(managerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${managerId}/employees`);
  }

  assignEmployeeToManager(managerId: number, employeeId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${managerId}/employees/${employeeId}`, {});
  }

  removeEmployeeFromManager(managerId: number, employeeId: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${managerId}/employees/${employeeId}`);
  }
}
