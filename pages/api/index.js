// pages/api/index.js
export default function handler(req, res) {
  // Chỉ chấp nhận GET request
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Dữ liệu trả về mẫu
  const data = {
    status: 'success',
    message: 'Welcome to MonHub API!',
    endpoints: {
      roblox: '/api/roblox'
    }
  };

  // Trả dữ liệu JSON
  res.status(200).json(data);
}
