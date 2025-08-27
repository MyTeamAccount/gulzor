import { getImageUrl } from './imageUtils';

// Test function to demonstrate smart image loading
export function testImageLoading() {
  console.log('🧪 Testing Smart Image Loading System...\n');

  // Test cases
  const testCases = [
    {
      input: 'abc123.jpg',
      expected: 'local uploaded file',
      description: 'Local uploaded image (filename only)'
    },
    {
      input: 'https://images.unsplash.com/photo-123.jpg',
      expected: 'external URL',
      description: 'External URL (internet)'
    },
    {
      input: 'https://localhost:8000/api/v1/files/def456.png',
      expected: 'local URL',
      description: 'Local URL (same domain)'
    },
    {
      input: null,
      expected: 'placeholder',
      description: 'Null/undefined input'
    },
    {
      input: '/placeholder-plant.jpg',
      expected: 'placeholder',
      description: 'Placeholder image'
    }
  ];

  testCases.forEach((testCase, index) => {
    const result = getImageUrl(testCase.input);
    console.log(`Test ${index + 1}: ${testCase.description}`);
    console.log(`  Input: ${testCase.input}`);
    console.log(`  Output: ${result}`);
    console.log(`  Expected: ${testCase.expected}`);
    console.log('');
  });

  console.log('✅ Smart Image Loading Test Complete!');
}

// Usage examples
export const imageLoadingExamples = {
  // Local uploaded files (just filename)
  localFile: 'abc123.jpg', // → http://localhost:8000/api/v1/files/abc123.jpg
  
  // External URLs (internet)
  externalUrl: 'https://images.unsplash.com/photo-123.jpg', // → https://images.unsplash.com/photo-123.jpg?t=1234567890
  
  // Placeholder images
  placeholder: '/placeholder-plant.jpg', // → /placeholder-plant.jpg
  
  // Null/undefined
  nullInput: null, // → /placeholder-plant.jpg
};
