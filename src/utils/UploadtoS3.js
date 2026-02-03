/**
 * Upload file to S3 via backend API
 * @param {File} file - The file to upload
 * @param {string} directory - The directory in S3 bucket (e.g., 'logos', 'tpo_logo')
 * @returns {Promise<{success: boolean, url?: string, message?: string}>}
 */
export const uploadToS3 = async (file, directory = 'logos') => {
  try {
    // Validate file
    if (!file) {
      return { success: false, message: 'No file provided' };
    }

    // Validate file type (images only)
    if (!file.type.startsWith('image/')) {
      return { success: false, message: 'Only image files are allowed' };
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return { success: false, message: 'File size should not exceed 5MB' };
    }

    // Create FormData
    const formData = new FormData();
    formData.append('file', file);
    formData.append('directory', directory);

    // Get API base URL from environment or default
    const API_BASE_URL = 'https://campus.internshipstudio.com/api';

    // Upload to backend
    const response = await fetch(`${API_BASE_URL}/upload/logo.php`, {
      method: 'POST',
      body: formData,
      credentials: 'include' // Include session cookies
    });

    const data = await response.json();

    if (data.success) {
      return {
        success: true,
        url: data.data.url,  // ✅ Access nested url
        filename: data.data.filename,
        message: data.message
      };
    } else {
      return {
        success: false,
        message: data.message || 'Upload failed'
      };
    }
  } catch (error) {
    console.error('Upload error:', error);
    return {
      success: false,
      message: error.message || 'Upload failed'
    };
  }
};

/**
 * Validate image file before upload
 * @param {File} file - The file to validate
 * @returns {{valid: boolean, error?: string}}
 */
export const validateImageFile = (file) => {
  if (!file) {
    return { valid: false, error: 'No file selected' };
  }

  // Check file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Only JPG, PNG, GIF, WebP, and SVG images are allowed' };
  }

  // Check file size (max 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    return { valid: false, error: 'File size should not exceed 5MB' };
  }

  return { valid: true };
};

/**
 * Create image preview URL
 * @param {File} file - The file to preview
 * @returns {Promise<string>} - The preview URL
 */
export const createImagePreview = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};