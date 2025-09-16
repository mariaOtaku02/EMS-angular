import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);

    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should make a POST request to login endpoint and store token', () => {
      const mockResponse = {
        token: 'jwt-token',
        user: { id: 1, username: 'testuser', role: 'EMPLOYEE' }
      };

      service.login('testuser', 'password').subscribe(response => {
        expect(response).toEqual(mockResponse);
        expect(localStorage.getItem('token')).toBe('jwt-token');
        expect(JSON.parse(localStorage.getItem('user') || '{}')).toEqual(mockResponse.user);
      });

      const req = httpMock.expectOne('http://localhost:3000/auth/login');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ username: 'testuser', password: 'password' });
      req.flush(mockResponse);
    });
  });

  describe('logout', () => {
    it('should remove token and user from localStorage', () => {
      localStorage.setItem('token', 'jwt-token');
      localStorage.setItem('user', JSON.stringify({ id: 1, username: 'testuser' }));

      service.logout();

      expect(localStorage.getItem('token')).toBeNull();
      expect(localStorage.getItem('user')).toBeNull();
    });
  });

  describe('forgotPassword', () => {
    it('should make a POST request to forgot-password endpoint', () => {
      const email = 'test@example.com';

      service.forgotPassword(email).subscribe();

const req = httpMock.expectOne('http://localhost:3000/auth/forgot-password');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ email });
      req.flush({});
    });
  });

  describe('getToken', () => {
    it('should return token from localStorage', () => {
      localStorage.setItem('token', 'jwt-token');
      expect(service.getToken()).toBe('jwt-token');
    });

    it('should return null if no token in localStorage', () => {
      expect(service.getToken()).toBeNull();
    });
  });
});
