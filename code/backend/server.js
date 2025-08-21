const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = 'data.json';

app.use(cors());
app.use(express.json());

// Đọc dữ liệu từ file
function readData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch (err) {
    return [];
  }
}

// Ghi dữ liệu vào file
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Lấy toàn bộ lịch tập
app.get('/schedule', (req, res) => {
  const data = readData();
  res.json(data);
});

// Ghi đè toàn bộ lịch tập
app.post('/schedule', (req, res) => {
  const newData = req.body;
  writeData(newData);
  res.json({ message: 'Saved successfully' });
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
