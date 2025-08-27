const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api/v1';

export interface UploadResponse {
  success: boolean;
  filename: string;
  url: string;
  message: string;
}

export interface FileInfo {
  filename: string;
  url: string;
  size: number;
  created: number;
  modified: number;
}

class FileService {
  async uploadFile(file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE}/files/upload/`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }

      return await response.json();
    } catch (error) {
      console.error('Upload failed:', error);
      throw new Error(error instanceof Error ? error.message : 'Upload failed');
    }
  }

  async deleteFile(filename: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE}/files/${filename}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      return true;
    } catch (error) {
      console.error('Delete failed:', error);
      return false;
    }
  }

  async getFileInfo(filename: string): Promise<FileInfo> {
    try {
      const response = await fetch(`${API_BASE}/files/info/${filename}`);
      
      if (!response.ok) {
        throw new Error('File not found');
      }

      return await response.json();
    } catch (error) {
      console.error('Get file info failed:', error);
      throw error;
    }
  }

  async listFiles(): Promise<string[]> {
    try {
      const response = await fetch(`${API_BASE}/files/list/`);
      
      if (!response.ok) {
        throw new Error('Failed to list files');
      }

      const data = await response.json();
      return data.files || [];
    } catch (error) {
      console.error('List files failed:', error);
      return [];
    }
  }

  getFileUrl(filename: string): string {
    return `${API_BASE}/files/${filename}`;
  }

  // Helper function to validate file before upload
  validateFile(file: File): { valid: boolean; error?: string } {
    // Check file size (10MB max)
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return { valid: false, error: 'File too large. Max size: 10MB' };
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return { valid: false, error: 'Unsupported file type. Allowed: JPG, PNG, WebP, GIF' };
    }

    return { valid: true };
  }
}

export const fileService = new FileService();
