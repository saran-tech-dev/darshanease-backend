const mongoose = require('mongoose');

let mongoServer;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;
    
    // Try to connect to the configured MongoDB URI first
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (err) {
      console.log('⚠️  Local MongoDB not available, starting in-memory MongoDB...');
    }
    
    // Fallback to in-memory MongoDB
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoServer = await MongoMemoryServer.create();
    uri = mongoServer.getUri();
    
    const conn = await mongoose.connect(uri);
    console.log(`✅ In-Memory MongoDB Connected: ${conn.connection.host}`);
    console.log('📦 Note: Data will be lost when server stops');
    
    // Auto-seed when using in-memory DB
    await seedData();
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    const Temple = require('../models/Temple');
    const DarshanSlot = require('../models/DarshanSlot');
    const User = require('../models/User');
    
    // Check if already seeded
    const templeCount = await Temple.countDocuments();
    if (templeCount > 0) return;
    
    console.log('🌱 Auto-seeding in-memory database...');
    
    // Create admin & demo users
    await User.create({
      name: 'Admin', email: 'admin@darshanease.com',
      password: 'admin123', role: 'ADMIN', phone: '9999999999'
    });
    await User.create({
      name: 'Demo User', email: 'user@darshanease.com',
      password: 'user123', role: 'USER', phone: '8888888888'
    });
    
    const temples = [
      {
        name: 'Tirumala Venkateswara Temple',
        location: 'Tirupati, Andhra Pradesh', state: 'Andhra Pradesh',
        description: 'Tirumala Venkateswara Temple is a famous Hindu temple dedicated to Lord Venkateswara, situated on the seventh peak of Tirumala Hills. It is the most visited religious place in the world, attracting millions of devotees annually.',
        deity: 'Lord Venkateswara',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Tirumala_090615.jpg/1280px-Tirumala_090615.jpg',
        timings: { opening: '03:00 AM', closing: '10:00 PM' },
        specialFeatures: ['Laddu Prasadam', 'Suprabhatam', 'Gold-plated Vimana', 'Seven Hills']
      },
      {
        name: 'Jagannath Temple',
        location: 'Puri, Odisha', state: 'Odisha',
        description: 'The Jagannath Temple in Puri is one of the four sacred Char Dham pilgrimage sites. Dedicated to Lord Jagannath, a form of Vishnu, the temple is famous for its annual Rath Yatra festival.',
        deity: 'Lord Jagannath',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Jagannath_Temple_Puri.jpg/800px-Jagannath_Temple_Puri.jpg',
        timings: { opening: '05:00 AM', closing: '10:00 PM' },
        specialFeatures: ['Rath Yatra', 'Mahaprasad', 'Nila Chakra', 'Flag on top changes daily']
      },
      {
        name: 'Meenakshi Amman Temple',
        location: 'Madurai, Tamil Nadu', state: 'Tamil Nadu',
        description: 'Meenakshi Amman Temple is a historic Hindu temple dedicated to Goddess Meenakshi and Lord Sundareswarar. With 14 colorful gopurams, the temple is a masterpiece of Dravidian architecture.',
        deity: 'Goddess Meenakshi & Lord Sundareswarar',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Meenakshi_Temple_Madurai.jpg/1280px-Meenakshi_Temple_Madurai.jpg',
        timings: { opening: '05:00 AM', closing: '09:30 PM' },
        specialFeatures: ['14 Gopurams', 'Thousand Pillar Hall', 'Golden Lotus Tank', 'Musical Pillars']
      },
      {
        name: 'Kashi Vishwanath Temple',
        location: 'Varanasi, Uttar Pradesh', state: 'Uttar Pradesh',
        description: 'Kashi Vishwanath Temple is one of the twelve Jyotirlingas dedicated to Lord Shiva. Located on the western bank of the holy river Ganga, it has been a center of worship for thousands of years.',
        deity: 'Lord Shiva',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Shri_Kashi_Vishwanath_Temple%2C_Varanasi%2C_India.jpg/800px-Shri_Kashi_Vishwanath_Temple%2C_Varanasi%2C_India.jpg',
        timings: { opening: '03:00 AM', closing: '11:00 PM' },
        specialFeatures: ['Jyotirlinga', 'Ganga Aarti', 'Gold Dome', 'Kashi Vishwanath Corridor']
      },
      {
        name: 'Somnath Temple',
        location: 'Veraval, Gujarat', state: 'Gujarat',
        description: 'Somnath Temple is the first among the twelve Jyotirlinga shrines of Lord Shiva. Located at the shore of the Arabian Sea, the temple symbolizes resilience and devotion.',
        deity: 'Lord Shiva',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Somnath_Temple_2020.jpg/1280px-Somnath_Temple_2020.jpg',
        timings: { opening: '06:00 AM', closing: '09:00 PM' },
        specialFeatures: ['First Jyotirlinga', 'Sound & Light Show', 'Arrow Pillar', 'Sea-facing location']
      },
      {
        name: 'Golden Temple',
        location: 'Amritsar, Punjab', state: 'Punjab',
        description: 'Sri Harmandir Sahib, commonly known as the Golden Temple, is the holiest Gurdwara and spiritual center of Sikhism. Its golden facade and serene atmosphere attract millions of visitors.',
        deity: 'Guru Granth Sahib',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Golden_temple_pano.jpg/1280px-Golden_temple_pano.jpg',
        timings: { opening: '04:00 AM', closing: '10:00 PM' },
        specialFeatures: ['Langar (Free Kitchen)', 'Amrit Sarovar', 'Gold Plated', 'Akhand Path']
      }
    ];
    
    const createdTemples = await Temple.insertMany(temples);
    
    const slotTypes = [
      { type: 'General', price: 50, capacity: 200 },
      { type: 'VIP', price: 300, capacity: 50 },
      { type: 'Special Pooja', price: 500, capacity: 30 },
      { type: 'Abhishekam', price: 1000, capacity: 15 }
    ];
    const timeSlots = [
      '06:00 AM - 08:00 AM', '08:00 AM - 10:00 AM', '10:00 AM - 12:00 PM',
      '02:00 PM - 04:00 PM', '04:00 PM - 06:00 PM', '06:00 PM - 08:00 PM'
    ];
    
    let totalSlots = 0;
    for (const temple of createdTemples) {
      const slots = [];
      for (let day = 0; day < 7; day++) {
        const date = new Date();
        date.setDate(date.getDate() + day);
        date.setHours(0, 0, 0, 0);
        
        slotTypes.forEach(st => {
          const numSlots = Math.floor(Math.random() * 2) + 2;
          const shuffled = [...timeSlots].sort(() => 0.5 - Math.random());
          for (let i = 0; i < numSlots; i++) {
            slots.push({
              temple: temple._id, date: new Date(date),
              timeSlot: shuffled[i], slotType: st.type,
              capacity: st.capacity,
              bookedCount: Math.floor(Math.random() * Math.floor(st.capacity * 0.4)),
              price: st.price, isActive: true
            });
          }
        });
      }
      await DarshanSlot.insertMany(slots);
      totalSlots += slots.length;
    }
    
    console.log(`👤 Admin: admin@darshanease.com / admin123`);
    console.log(`👤 User: user@darshanease.com / user123`);
    console.log(`🛕 ${createdTemples.length} temples seeded`);
    console.log(`🎫 ${totalSlots} darshan slots seeded`);
  } catch (error) {
    console.error('Seeding error:', error.message);
  }
};

module.exports = connectDB;
