"use client";

import { useState, useCallback, useRef } from "react";
import { Upload, File, X, CheckCircle, AlertCircle, Image as ImageIcon } from "lucide-react";
import axios from "axios";

export default function FileUpload({ onUploadSuccess }: { onUploadSuccess: () => void }) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setError(null);
      setSuccess(false);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
      setSuccess(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
      setError(null);
      setSuccess(false);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    // Reset the file input to clear the displayed filename
    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  const clearAllImages = () => {
    setImages([]);
    // Reset the file input to clear the displayed filename
    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  const handleUpload = async () => {
    if (!file && images.length === 0) {
      setError("Please upload at least a document or some images");
      return;
    }

    setUploading(true);
    setError(null);

    const formData = new FormData();

    if (file) {
      formData.append("file", file);
    }

    images.forEach((img) => {
      formData.append("images", img);
    });

    try {
      await axios.post("http://localhost:8000/api/v1/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setSuccess(true);
      setFile(null);
      setImages([]);
      onUploadSuccess();
    } catch (err: any) {
      setError(err.response?.data?.detail || "Upload failed. Please try again.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="w-full fade-in">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Document Upload Section */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-3 flex items-center text-primary">
            <File className="w-5 h-5 mr-2" />
            Requirements Document
          </h3>
          <p className="text-sm text-muted mb-4">Upload your SRS, specification, or requirements file</p>

          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition ${isDragging
              ? "border-primary bg-secondary"
              : "border-primary/20 hover:border-primary/40"
              }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleChange}
              accept=".pdf,.docx,.txt"
            />

            {!file ? (
              <div className="flex flex-col items-center text-muted">
                <Upload className="w-10 h-10 mb-3" style={{ color: 'var(--primary)' }} />
                <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>Click or drag file here</p>
                <p className="text-xs mt-1">PDF, DOCX, TXT</p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <File className="w-10 h-10 mb-3 text-primary" />
                <p className="text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>{file.name}</p>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setFile(null);
                  }}
                  className="text-xs text-error hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Image Upload Section */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-3 flex items-center text-primary">
            <ImageIcon className="w-5 h-5 mr-2" />
            UI Screenshots
          </h3>
          <p className="text-sm text-muted mb-4">Add UI mockups or screenshots for visual testing</p>

          <div className="relative">
            <input
              ref={imageInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-secondary file:text-primary file:transition file:cursor-pointer hover:file:opacity-90"
            />
          </div>

          {images.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>
                {images.length} image{images.length > 1 ? 's' : ''} selected
              </p>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                {images.map((img, index) => (
                  <div key={index} className="relative group bg-secondary rounded p-2">
                    <div className="flex items-center space-x-2">
                      <ImageIcon className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-xs text-muted truncate flex-1">{img.name}</span>
                      <button
                        onClick={() => removeImage(index)}
                        className="flex-shrink-0 p-1 bg-error text-white rounded-full hover:opacity-80"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={clearAllImages}
                className="mt-2 text-xs text-error hover:underline"
              >
                Clear all images
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="mb-4 p-3 bg-error/10 text-error rounded-lg flex items-center text-sm border border-error/20">
          <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-success/10 text-success rounded-lg flex items-center text-sm border border-success/20">
          <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0" />
          Upload successful! Job started. Check the table below for status.
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={(!file && images.length === 0) || uploading}
        className={`btn w-full py-3 px-6 ${(!file && images.length === 0) || uploading
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "btn-primary"
          }`}
      >
        {uploading
          ? "Uploading..."
          : (!file && images.length === 0)
            ? "Select Document or Images to Continue"
            : file && images.length > 0
              ? `Generate Test Cases (Doc + ${images.length} Image${images.length > 1 ? 's' : ''})`
              : file
                ? "Generate Test Cases from Document"
                : `Generate Test Cases from ${images.length} Image${images.length > 1 ? 's' : ''}`
        }
      </button>

      {(!file && images.length === 0) && (
        <p className="mt-3 text-sm text-center text-muted">
          Upload a requirements document, UI screenshots, or both to get started.
        </p>
      )}
    </div>
  );
}
