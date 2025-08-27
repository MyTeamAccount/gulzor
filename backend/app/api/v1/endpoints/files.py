from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from fastapi.responses import FileResponse
from typing import List
from app.services.file_service import file_service
import os

router = APIRouter()

@router.post("/upload/")
async def upload_file(file: UploadFile = File(...)):
    """Upload a file and return filename"""
    try:
        filename = await file_service.save_uploaded_file(file)
        return {
            "success": True,
            "filename": filename,
            "url": file_service.get_file_url(filename),
            "message": "File uploaded successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/{filename}")
async def get_file(filename: str):
    """Serve uploaded file"""
    if not file_service.file_exists(filename):
        raise HTTPException(status_code=404, detail="File not found")
    
    file_path = file_service.get_file_path(filename)
    return FileResponse(
        path=file_path,
        filename=filename,
        media_type='image/jpeg'  # Adjust based on file type
    )

@router.delete("/{filename}")
async def delete_file(filename: str):
    """Delete uploaded file"""
    success = await file_service.delete_file(filename)
    if not success:
        raise HTTPException(status_code=404, detail="File not found")
    
    return {
        "success": True,
        "message": "File deleted successfully"
    }

@router.get("/list/")
async def list_files():
    """List all uploaded files"""
    files = file_service.list_files()
    return {
        "files": files,
        "count": len(files)
    }

@router.get("/info/{filename}")
async def get_file_info(filename: str):
    """Get file information"""
    if not file_service.file_exists(filename):
        raise HTTPException(status_code=404, detail="File not found")
    
    file_path = file_service.get_file_path(filename)
    stat = file_path.stat()
    
    return {
        "filename": filename,
        "url": file_service.get_file_url(filename),
        "size": stat.st_size,
        "created": stat.st_ctime,
        "modified": stat.st_mtime
    }
