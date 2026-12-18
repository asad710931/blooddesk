'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface PhotoUploaderProps {
  uuid?: string;
  label?: string;
  maxSizeMB?: number;
  isOpen?: boolean;
  onClose?: () => void;
  onFileSelect?: (file: File | null) => void;
  onUploadSuccess?: (data: any) => void;
}

export default function PhotoUploader({
  uuid,
  label = 'Upload Photo',
  maxSizeMB = 5,
  isOpen = true,
  onClose,
  onFileSelect,
  onUploadSuccess,
}: PhotoUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  // Clean up object URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  if (!isOpen) return null;

  const validateAndProcessFile = (file: File) => {
    setError(null);

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Image must be smaller than ${maxSizeMB}MB.`);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setSelectedFile(file);
    onFileSelect?.(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndProcessFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndProcessFile(file);
    }
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setError(null);
    onFileSelect?.(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClose = () => {
    handleRemove();
    onClose?.();
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a photo before uploading.');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      if (uuid) {
        formData.append('uuid', uuid);
      }
      formData.append('file', selectedFile);

      const response = await fetch('/api/users/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      
      if (!response.ok) {
        setError(data.message || 'Failed to upload profile picture.');
        return;
      }

      onUploadSuccess?.(data);
      router.refresh();
      handleClose();
    } catch (err) {
      setError('Network error while uploading. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-[400px] rounded-xl border border-gray-200 bg-white p-5 shadow-lg fixed z-50 top-[15%] left-1/2 -translate-x-1/2 overflow-y-auto my-4">
      {/* Top Header with Label and Close Button */}
      <div className="flex items-center justify-between mb-3">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>

        {onClose && (
          <button
            type="button"
            onClick={handleClose}
            disabled={isUploading}
            aria-label="Close uploader"
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition disabled:opacity-50"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {!previewUrl ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400 bg-gray-50'
          }`}
        >
          <svg
            className="w-10 h-10 text-gray-400 mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-sm text-gray-600 text-center">
            <span className="font-semibold text-blue-600">Click to upload</span>{' '}
            or drag and drop
          </p>
          <p className="text-xs text-gray-400 mt-1">
            PNG, JPG, WEBP up to {maxSizeMB}MB
          </p>
        </div>
      ) : (
        <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-64 object-contain"
          />
          <button
            type="submit"
            onClick={handleRemove}
            disabled={isUploading}
            className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3 py-1.5 rounded-md shadow transition disabled:opacity-50"
          >
            Remove
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

      <button
        type="button"
        disabled={!selectedFile || isUploading}
        onClick={handleUpload}
        className="text-md px-2 py-2 mt-3 w-full bg-red-500 rounded-sm text-white font-bold hover:bg-red-600 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isUploading ? 'Uploading...' : 'Upload Profile Picture'}
      </button>
    </div>
  );
}
