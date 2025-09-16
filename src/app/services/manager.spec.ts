import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ManagerService } from './manager.service';
import { Manager } from '../models/manager.model';


describe('ManagerService', () => {
  let service: ManagerService;
  let httpMock: HttpTestingController;

  const mockManager: Manager = {
    id: 1,
    name: 'mariem mariem',
    email: 'mariem@gmail.com',
    password: 'password',
    department: 'tech',
    contact: '1234567890'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ManagerService]
    });
    service = TestBed.inject(ManagerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllManagers', () => {
    it('should return all managers', () => {
      const mockManagers: Manager[] = [mockManager];

      service.getAllManagers().subscribe(managers => {
        expect(managers).toEqual(mockManagers);
      });

      const req = httpMock.expectOne('http://localhost:3000/manager/managers');
      expect(req.request.method).toBe('GET');
      req.flush(mockManagers);
    });
  });

  describe('getManagerById', () => {
    it('should return manager by id', () => {
      service.getManagerById(1).subscribe(manager => {
        expect(manager).toEqual(mockManager);
      });

      const req = httpMock.expectOne('http://localhost:3000/manager/managers/1');
      expect(req.request.method).toBe('GET');
      req.flush(mockManager);
    });
  });

  describe('createManager', () => {
    it('should create a new manager', () => {
      service.createManager(mockManager).subscribe(manager => {
        expect(manager).toEqual(mockManager);
      });

      const req = httpMock.expectOne('http://localhost:3000/manager/managers');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockManager);
      req.flush(mockManager);
    });
  });

  describe('getManagersByDepartment', () => {
    it('should return managers by department', () => {
      const mockManagers: Manager[] = [mockManager];

      service.getManagersByDepartment('IT').subscribe(managers => {
        expect(managers).toEqual(mockManagers);
      });

      const req = httpMock.expectOne('http://localhost:3000/manager/managers/department?department=IT');
      expect(req.request.method).toBe('GET');
      req.flush(mockManagers);
    });
  });

  describe('getManagerEmployees', () => {
    it('should return employees for a manager', () => {
      const mockEmployees = [{ id: 1, name: 'John Doe' }];

      service.getManagerEmployees(1).subscribe(employees => {
        expect(employees).toEqual(mockEmployees);
      });

      const req = httpMock.expectOne('http://localhost:3000/manager/managers/1/employees');
      expect(req.request.method).toBe('GET');
      req.flush(mockEmployees);
    });
  });
});
