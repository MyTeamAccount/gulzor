import os
import uuid
import shutil
from pathlib import Path
from typing import Optional
from fastapi import UploadFile, HTTPException
from fastapi.responses import FileResponse
import aiofiles
from PIL import Image
import io

class FileService:
    def __init__(self):
        self.upload_dir = Path("upload_images")
        self.upload_dir.mkdir(exist_ok=True)
        
        # Supported image formats
        self.allowed_extensions = {'.jpg', '.jpeg', '.png', '.webp', '.gif'}
        self.max_file_size = 10 * 1024 * 1024  # 10MB
        
    def generate_filename(self, original_filename: str) -> str:
        """Generate unique filename with original extension"""
        ext = Path(original_filename).suffix.lower()
        if ext not in self.allowed_extensions:
            raise HTTPException(status_code=400, detail=f"Unsupported file type. Allowed: {', '.join(self.allowed_extensions)}")
        
        unique_id = str(uuid.uuid4())
        return f"{unique_id}{ext}"
    
    async def save_uploaded_file(self, file: UploadFile) -> str:
        """Save uploaded file and return filename"""
        try:
            # Validate file size
            if file.size and file.size > self.max_file_size:
                raise HTTPException(status_code=400, detail="File too large. Max size: 10MB")
            
            # Validate file type
            if not file.filename:
                raise HTTPException(status_code=400, detail="No filename provided")
            
            filename = self.generate_filename(file.filename)
            file_path = self.upload_dir / filename
            
            # Save file
            async with aiofiles.open(file_path, 'wb') as f:
                content = await file.read()
                await f.write(content)
            
            # Optimize image if it's an image file
            await self.optimize_image(file_path)
            
            return filename
            
        except Exception as e:
            if isinstance(e, HTTPException):
                raise e
            raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")
    
    async def optimize_image(self, file_path: Path):
        """Optimize image for web use"""
        try:
            with Image.open(file_path) as img:
                # Convert to RGB if necessary
                if img.mode in ('RGBA', 'LA', 'P'):
                    img = img.convert('RGB')
                
                # Resize if too large (max 1920x1080)
                max_size = (1920, 1080)
                if img.size[0] > max_size[0] or img.size[1] > max_size[1]:
                    img.thumbnail(max_size, Image.Resampling.LANCZOS)
                
                # Save optimized image
                img.save(file_path, 'JPEG', quality=85, optimize=True)
                
        except Exception as e:
            print(f"Warning: Failed to optimize image {file_path}: {e}")
    
    def get_file_path(self, filename: str) -> Path:
        """Get full file path from filename"""
        return self.upload_dir / filename
    
    def file_exists(self, filename: str) -> bool:
        """Check if file exists"""
        return self.get_file_path(filename).exists()
    
    async def delete_file(self, filename: str) -> bool:
        """Delete file by filename"""
        try:
            file_path = self.get_file_path(filename)
            if file_path.exists():
                file_path.unlink()
                return True
            return False
        except Exception as e:
            print(f"Error deleting file {filename}: {e}")
            return False
    
    def get_file_url(self, filename: str) -> str:
        """Get file URL for frontend"""
        return f"/api/v1/files/{filename}"
    
    def list_files(self) -> list[str]:
        """List all uploaded files"""
        try:
            return [f.name for f in self.upload_dir.iterdir() if f.is_file()]
        except Exception as e:
            print(f"Error listing files: {e}")
            return []

# Global file service instance
file_service = FileService()
