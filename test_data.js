import { generateMockPatient } from './src/mock_data.js';

try {
    console.log('Testing ID: 12345678');
    const data = generateMockPatient('12345678');
    console.log('Success:', JSON.stringify(data, null, 2));
} catch (error) {
    console.error('Error:', error);
}
