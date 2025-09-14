import CryptoJS from 'crypto-js';

// Secret key for encryption - in production, this should be stored securely
const SECRET_KEY = 'affiliate-marketing-secret-key-2024';

export const encryptLink = (url) => {
  try {
    const encrypted = CryptoJS.AES.encrypt(url, SECRET_KEY).toString();
    return btoa(encrypted); // Base64 encode for URL safety
  } catch (error) {
    console.error('Encryption error:', error);
    return null;
  }
};

export const decryptLink = (encryptedUrl) => {
  try {
    const decodedUrl = atob(encryptedUrl); // Base64 decode
    const decrypted = CryptoJS.AES.decrypt(decodedUrl, SECRET_KEY);
    return decrypted.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Decryption error:', error);
    return null;
  }
};

// Function to handle encrypted link clicks
export const handleEncryptedLink = (encryptedUrl) => {
  const decryptedUrl = decryptLink(encryptedUrl);
  if (decryptedUrl) {
    window.open(decryptedUrl, '_blank', 'noopener,noreferrer');
  } else {
    console.error('Failed to decrypt link');
  }
};
