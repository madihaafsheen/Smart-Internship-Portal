const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

global.useMockDB = false;
global.mockDbPath = path.join(__dirname, '..', 'data', 'db.json');

const connectDB = async () => {
  if (process.env.DB_MODE === 'mock') {
    console.log('⚠️ DB_MODE explicitly set to mock. Using local JSON file-based database...');
    initMockDB();
    return;
  }

  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smart_internship_portal';
  
  try {
    // Set a short connection timeout so it fails quickly if MongoDB isn't running
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 2000, // 2 seconds
    });
    console.log('🚀 MongoDB connected successfully!');
  } catch (error) {
    console.warn(`⚠️ Failed to connect to MongoDB at ${mongoURI}: ${error.message}`);
    console.warn('⚠️ Falling back to local JSON file-based database (Zero-config mode)...');
    initMockDB();
  }
};

const initMockDB = () => {
  global.useMockDB = true;
  const dataDir = path.dirname(global.mockDbPath);
  
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  
  if (!fs.existsSync(global.mockDbPath)) {
    // Write an empty schema structure
    const initialSchema = {
      users: [],         // Students and Companies are stored here with role field
      internships: [],
      applications: [],
      admins: []
    };
    fs.writeFileSync(global.mockDbPath, JSON.stringify(initialSchema, null, 2), 'utf8');
    console.log('📄 Created new local database seed file: backend/data/db.json');
  } else {
    console.log('📄 Loaded existing local database: backend/data/db.json');
  }
};

// Helpers for reading/writing mock database
const getMockData = () => {
  try {
    const data = fs.readFileSync(global.mockDbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading mock DB file:', err);
    return { users: [], internships: [], applications: [], admins: [] };
  }
};

const saveMockData = (data) => {
  try {
    fs.writeFileSync(global.mockDbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing to mock DB file:', err);
  }
};

module.exports = {
  connectDB,
  getMockData,
  saveMockData
};
