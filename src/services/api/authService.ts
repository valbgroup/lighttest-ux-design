import { API_BASE_URL } from './config';

export interface AuthUser {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role?: string;
  profile?: string;
  status?: string;
  created?: string;
}

export interface Workspace {
  id: number;
  name: string;
  profile: 'Education' | 'Professional';
  created_at?: string;
  updated_at?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: AuthUser;
    accessToken: string;
    workspace?: Workspace;
  };
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  organizationName: string;
  organizationProfile: 'Education' | 'Professional';
  planId?: string;
}

class AuthService {
  private baseUrl = `${API_BASE_URL}/auth`;

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await fetch(`${this.baseUrl}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Login failed' }));
      throw new Error(error.message || 'Login failed');
    }

    return response.json();
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await fetch(`${this.baseUrl}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Registration failed' }));
      throw new Error(error.message || 'Registration failed');
    }

    return response.json();
  }

  async logout(): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${this.baseUrl}/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Logout failed');
    }

    return response.json();
  }

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${this.baseUrl}/forgot-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error('Password reset request failed');
    }

    return response.json();
  }

  async resetPassword(token: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${this.baseUrl}/reset-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token, newPassword }),
    });

    if (!response.ok) {
      throw new Error('Password reset failed');
    }

    return response.json();
  }

  async verifyEmail(token: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${this.baseUrl}/verify-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token }),
    });

    if (!response.ok) {
      throw new Error('Email verification failed');
    }

    return response.json();
  }

  // Token management
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  setAccessToken(token: string): void {
    localStorage.setItem('accessToken', token);
  }

  removeAccessToken(): void {
    localStorage.removeItem('accessToken');
  }

  // User data management
  getCurrentUser(): AuthUser | null {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
  }

  setCurrentUser(user: AuthUser): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  removeCurrentUser(): void {
    localStorage.removeItem('currentUser');
  }

  // Workspace management
  getCurrentWorkspace(): Workspace | null {
    const workspaceData = localStorage.getItem('currentWorkspace');
    return workspaceData ? JSON.parse(workspaceData) : null;
  }

  setCurrentWorkspace(workspace: Workspace): void {
    localStorage.setItem('currentWorkspace', JSON.stringify(workspace));
  }

  removeCurrentWorkspace(): void {
    localStorage.removeItem('currentWorkspace');
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getAccessToken() && !!this.getCurrentUser();
  }

  // Complete logout (clear all data)
  clearAuthData(): void {
    this.removeAccessToken();
    this.removeCurrentUser();
    this.removeCurrentWorkspace();
  }
}

export const authService = new AuthService();