// Shared types and utilities for the Google Drive Clone

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export type FileType = 'file' | 'folder';

export interface DriveItem {
  id: string;
  name: string;
  type: FileType;
  parentId: string | null;
  createdAt: string;
  updatedAt: string;
  size?: number;
  mimeType?: string;
}
