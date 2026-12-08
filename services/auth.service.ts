import { api } from './api';
import { User, LoginFormData, Session } from '@/types';

export const authService = {
  /**
   * Login user
   */
  async login(credentials: LoginFormData) {
    return api.post<Session>('/auth/login', credentials);
  },

  /**
   * Logout user
   */
  async logout() {
    return api.post('/auth/logout');
  },

  /**
   * Get current user session
   */
  async getSession() {
    return api.get<Session>('/auth/session');
  },

  /**
   * Refresh session
   */
  async refreshSession() {
    return api.post<Session>('/auth/refresh');
  },

  /**
   * Request password reset
   */
  async requestPasswordReset(email: string) {
    return api.post('/auth/password-reset/request', { email });
  },

  /**
   * Reset password with token
   */
  async resetPassword(token: string, newPassword: string) {
    return api.post('/auth/password-reset/confirm', { token, newPassword });
  },

  /**
   * Change password
   */
  async changePassword(currentPassword: string, newPassword: string) {
    return api.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  },

  /**
   * Verify MFA token
   */
  async verifyMFA(token: string) {
    return api.post<Session>('/auth/mfa/verify', { token });
  },
};
