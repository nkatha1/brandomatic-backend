const axios = require('axios');

async function testBrandAPI() {
  try {
    const res = await axios.post('http://localhost:3001/brand/generate', {
      industry: 'tech',
      tone: 'modern and bold',
    });

    console.log('✅ Success! Response:');
    console.log(res.data);
  } catch (err) {
    console.error('❌ Error occurred:');
    if (err.response) {
      console.error('Status:', err.response.status);
      console.error('Data:', err.response.data);
    } else {
      console.error('Message:', err.message);
    }
  }
}

testBrandAPI();