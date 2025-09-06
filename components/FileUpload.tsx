
import React, { useState, useCallback } from 'react';
import { UploadCloudIcon } from './icons';

interface FileUploadProps {
  onFileChange: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileChange }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith('video/')) {
        onFileChange(file);
      } else {
        alert('Please select a valid video file.');
      }
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  }, [onFileChange]);

  return (
    <div className="max-w-3xl mx-auto text-center">
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`p-12 border-4 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${
          isDragging ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
        }`}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="video/mp4,video/x-m4v,video/*"
          onChange={(e) => handleFileSelect(e.target.files)}
        />
        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-4">
          <UploadCloudIcon className="w-16 h-16 text-gray-400" />
          <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">
            Drag & drop your video here
          </p>
          <p className="text-gray-500 dark:text-gray-400">or</p>
          <span className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            Browse File
          </span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Supports MP4, MOV, AVI, MKV (up to 1GB)
          </p>
        </label>
      </div>
    </div>
  );
};
