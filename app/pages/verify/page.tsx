'use client';

import { Header } from '@/app/components/header';
import NavBar from '@/app/components/nav';
import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';

export default function DocumentVerificationForm() {
  const [docType, setDocType] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const searchParam=useSearchParams()
  const uuid=searchParam.get('uuid')?.trim()



  // Handle file selection, validation, and preview generation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const selectedFile = e.target.files?.[0];
    
    if (!selectedFile) return;

    // Validate file size (e.g., max 5MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB.');
      return;
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Only JPG, PNG, or PDF files are accepted.');
      return;
    }

    setFile(selectedFile);

    // Create image preview if it's an image
    if (selectedFile.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(selectedFile));
    } else {
      setPreviewUrl(null);
    }
  };

  // Send file + text using FormData
  const updateUserData = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!uuid||uuid.length<=35) {
       setError('Problem With Donor Please Revisit.');
       return;
      }
    if (!docType.trim()) {
      setError('Please enter or select the type of document.');
      return;
    }
    if (!file) {
      setError('Please select a document file to upload.');
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();

      formData.append('uuid', uuid);
      formData.append('doc-type', docType);
      formData.append('file', file);

      const response = await fetch('/api/verify', {
        method: 'POST',
        body: formData, // Do not set Content-Type manually
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to upload document.');
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Suspense fallback={<div className="text-center mt-20">Loading form...</div>}>
        <div>
            <Header/>
        <div className="max-w-[600px] mx-auto bg-white p-5 mt-20 rounded-xl shadow-md border border-gray-100">
        {/* Header */}
        <div className="text-center mb-6 mx-w-[800px]">
            <h1 className="text-2xl font-bold text-gray-800">Document for Verification</h1>
            <p className="text-sm text-gray-500 mt-1">
            Verify your blood group to ensure safe and fast donations.
            </p>
        </div>

        {/* Requirements Box */}
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-red-800 mb-2">
            Document Requirements
            </h2>
            <ul className="text-sm text-red-700 space-y-1.5 list-disc list-inside">
            <li>Issued by an authorized hospital, clinic, or diagnostic lab</li>
            <li>clearly and readable your <strong>Full Name</strong> &amp; <strong>Blood Group</strong></li>
            </ul>
        </div>

        {/* Form */}
        <form onSubmit={updateUserData} className="space-y-5">
            {/* Document Type Input */}
            <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
                Document Type <span className="text-red-500">*</span>
            </label>
            <input
                type="text"
                list="doc-suggestions"
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                placeholder="e.g., Diagnostic Lab Report, Donor Card, Medical Certificate"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
            />
            {/* Built-in autocomplete suggestions while still allowing custom typing */}
            <datalist id="doc-suggestions">
                <option value="Diagnostic Lab Blood Test Report" />
                <option value="Hospital Discharge Summary" />
                <option value="Previous Blood Donor Card" />
                <option value="National ID / Driving License (with Blood Group)" />
            </datalist>
            </div>

            {/* File Upload Dropzone */}
            <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
                Upload Document <span className="text-red-500">*</span>
            </label>
            <label className="flex flex-col items-center justify-center w-full h-30 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-red-400 transition">
                <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                {file ? (
                    <>
                    <p className="text-sm font-semibold text-green-700 truncate max-w-xs">
                        ✓ {file.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                        {(file.size / 1024 / 1024).toFixed(2)} MB — Click to change file
                    </p>
                    </>
                ) : (
                    <>
                    <svg className="w-8 h-8 mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-sm text-gray-600">
                        <span className="font-semibold text-red-600">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG, or PDF (Max 5MB)</p>
                    </>
                )}
                </div>
                <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleFileChange}
                className="hidden"
                />
            </label>

            {/* Image Preview */}
            {previewUrl && (
                <div className="mt-3 relative rounded-lg overflow-hidden border border-gray-200">
                <img src={previewUrl} alt="Document preview" className="w-full max-h-48 object-contain bg-gray-100" />
                </div>
            )}
            </div>

            {/* Error / Success Alerts */}
            {error && (
            <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">
                {error}
            </div>
            )}
            {success && (
            <div className="p-3 text-sm text-green-700 bg-green-100 rounded-lg">
                Document uploaded successfully! It is now pending review.
            </div>
            )}

            {/* Privacy Note */}
            <p className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg border border-gray-100">
            <strong>Why do we ask for this?</strong> Verifying your actual blood group prevents medical mismatches and makes emergency donations faster and safer. Your document is stored securely and only used for verification.
            </p>

            {/* Submit Button */}
            <button
            type="submit"
            disabled={isUploading}
            className="w-full bg-red-600 text-white px-4 py-3 font-bold rounded-lg hover:bg-red-700 focus:ring-4 focus:ring-red-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
            {isUploading ? 'Uploading Document...' : 'Upload Document'}
            </button>
        </form>
        </div>
        <div className='mb-30'></div>
            <NavBar/>

        </div>
    </Suspense>
  );
}
