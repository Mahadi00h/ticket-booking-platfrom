import { useState, useRef } from 'react';
import { HiPhotograph, HiX, HiUpload } from 'react-icons/hi';
import { useImageUpload } from '../../../hooks';
import { Button, Spinner } from '../../common';
import { cn } from '../../../utils/cn';

const ImageUploader = ({ imageUrl, onUpload, onRemove }) => {
  const fileInputRef = useRef(null);
  const { uploadImageWithToast, isUploading } = useImageUpload();
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = async (file) => {
    if (file) {
      try {
        const url = await uploadImageWithToast(file);
        onUpload(url);
      } catch (error) {
        console.error('Upload error:', error);
      }
    }
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    handleFileSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  if (imageUrl) {
    return (
      <div className="relative">
        <div className="relative rounded-lg overflow-hidden border border-base-300">
          <img
            src={imageUrl}
            alt="Uploaded"
            className="w-full h-48 object-cover"
          />
          <button
            type="button"
            onClick={onRemove}
            className="absolute top-2 right-2 p-1.5 bg-error text-white rounded-full hover:bg-error/80 transition-colors"
          >
            <HiX className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-base-content/60 mt-2">
          Click the X to remove and upload a different image
        </p>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={cn(
        'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
        dragOver
          ? 'border-primary bg-primary/5'
          : 'border-base-300 hover:border-primary/50'
      )}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />

      {isUploading ? (
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" />
          <p className="text-base-content/70">Uploading image...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-base-200 rounded-full flex items-center justify-center">
            <HiPhotograph className="w-8 h-8 text-base-content/50" />
          </div>
          <div>
            <p className="text-base-content font-medium">
              Drop your image here, or{' '}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-primary hover:underline"
              >
                browse
              </button>
            </p>
            <p className="text-sm text-base-content/60 mt-1">
              Supports: JPG, PNG, GIF, WEBP (max 5MB)
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            leftIcon={<HiUpload className="w-4 h-4" />}
          >
            Select Image
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;