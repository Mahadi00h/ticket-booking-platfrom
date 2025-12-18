const IMGBB_API_KEY = import.meta.env.VITE_IMGBB_API_KEY;
const IMGBB_URL = 'https://api.imgbb.com/1/upload';

/**
 * Upload image to ImgBB
 */
export const uploadImage = async (file) => {
  if (!file) {
    throw new Error('No file provided');
  }

  // Validate file type
  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    throw new Error('Invalid file type. Please upload an image (JPG, PNG, GIF, WEBP)');
  }

  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error('File size too large. Maximum size is 5MB');
  }

  const formData = new FormData();
  formData.append('image', file);
  formData.append('key', IMGBB_API_KEY);

  try {
    const response = await fetch(IMGBB_URL, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error?.message || 'Failed to upload image');
    }

    return {
      url: data.data.display_url,
      deleteUrl: data.data.delete_url,
      thumbnail: data.data.thumb?.url,
      medium: data.data.medium?.url,
    };
  } catch (error) {
    console.error('Image upload error:', error);
    throw error;
  }
};

/**
 * Upload image from URL
 */
export const uploadImageFromUrl = async (imageUrl) => {
  if (!imageUrl) {
    throw new Error('No URL provided');
  }

  const formData = new FormData();
  formData.append('image', imageUrl);
  formData.append('key', IMGBB_API_KEY);

  try {
    const response = await fetch(IMGBB_URL, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error?.message || 'Failed to upload image');
    }

    return {
      url: data.data.display_url,
      deleteUrl: data.data.delete_url,
      thumbnail: data.data.thumb?.url,
    };
  } catch (error) {
    console.error('Image upload error:', error);
    throw error;
  }
};

/**
 * Convert file to base64
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Validate image file
 */
export const validateImageFile = (file) => {
  const errors = [];

  if (!file) {
    errors.push('No file selected');
    return { isValid: false, errors };
  }

  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    errors.push('Invalid file type. Allowed: JPG, PNG, GIF, WEBP');
  }

  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    errors.push('File size exceeds 5MB limit');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export default {
  uploadImage,
  uploadImageFromUrl,
  fileToBase64,
  validateImageFile,
};
