const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Temple = require('../models/Temple');
const DarshanSlot = require('../models/DarshanSlot');
const User = require('../models/User');

const temples = [
  {
    name: 'Tirumala Venkateswara Temple',
    location: 'Tirupati, Andhra Pradesh',
    state: 'Andhra Pradesh',
    description: 'Tirumala Venkateswara Temple is a famous Hindu temple dedicated to Lord Venkateswara, situated on the seventh peak of Tirumala Hills. It is the most visited religious place in the world, attracting millions of devotees annually. The temple is renowned for its Dravidian architecture and spiritual significance.',
    deity: 'Lord Venkateswara',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Tirumala_090615.jpg/1280px-Tirumala_090615.jpg',
    timings: { opening: '03:00 AM', closing: '10:00 PM' },
    specialFeatures: ['Laddu Prasadam', 'Suprabhatam', 'Gold-plated Vimana', 'Seven Hills']
  },
  {
    name: 'Jagannath Temple',
    location: 'Puri, Odisha',
    state: 'Odisha',
    description: 'The Jagannath Temple in Puri is one of the four sacred Char Dham pilgrimage sites. Dedicated to Lord Jagannath, a form of Vishnu, the temple is famous for its annual Rath Yatra festival. The temple is an architectural marvel with its towering shikhara rising 214 feet above the ground.',
    deity: 'Lord Jagannath',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Jagannath_Temple_Puri.jpg/800px-Jagannath_Temple_Puri.jpg',
    timings: { opening: '05:00 AM', closing: '10:00 PM' },
    specialFeatures: ['Rath Yatra', 'Mahaprasad', 'Nila Chakra', 'Flag on top changes daily']
  },
  {
    name: 'Meenakshi Amman Temple',
    location: 'Madurai, Tamil Nadu',
    state: 'Tamil Nadu',
    description: 'Meenakshi Amman Temple is a historic Hindu temple dedicated to Goddess Meenakshi and Lord Sundareswarar. With 14 colorful gopurams adorned with thousands of mythological figures, the temple is a masterpiece of Dravidian architecture and one of the most iconic temples in South India.',
    deity: 'Goddess Meenakshi & Lord Sundareswarar',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Meenakshi_Temple_Madurai.jpg/1280px-Meenakshi_Temple_Madurai.jpg',
    timings: { opening: '05:00 AM', closing: '09:30 PM' },
    specialFeatures: ['14 Gopurams', 'Thousand Pillar Hall', 'Golden Lotus Tank', 'Musical Pillars']
  },
  {
    name: 'Kashi Vishwanath Temple',
    location: 'Varanasi, Uttar Pradesh',
    state: 'Uttar Pradesh',
    description: 'Kashi Vishwanath Temple is one of the twelve Jyotirlingas dedicated to Lord Shiva. Located on the western bank of the holy river Ganga, the temple has been a center of worship and pilgrimage for thousands of years. The temple\'s golden spire and dome are iconic symbols of Varanasi.',
    deity: 'Lord Shiva',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Shri_Kashi_Vishwanath_Temple%2C_Varanasi%2C_India.jpg/800px-Shri_Kashi_Vishwanath_Temple%2C_Varanasi%2C_India.jpg',
    timings: { opening: '03:00 AM', closing: '11:00 PM' },
    specialFeatures: ['Jyotirlinga', 'Ganga Aarti', 'Gold Dome', 'Kashi Vishwanath Corridor']
  },
  {
    name: 'Somnath Temple',
    location: 'Veraval, Gujarat',
    state: 'Gujarat',
    description: 'Somnath Temple is the first among the twelve Jyotirlinga shrines of Lord Shiva. Located at the shore of the Arabian Sea, the temple has been destroyed and rebuilt several times throughout history, symbolizing resilience and devotion. The current structure is built in the Chalukya style of temple architecture.',
    deity: 'Lord Shiva',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Somnath_Temple_2020.jpg/1280px-Somnath_Temple_2020.jpg',
    timings: { opening: '06:00 AM', closing: '09:00 PM' },
    specialFeatures: ['First Jyotirlinga', 'Sound & Light Show', 'Arrow Pillar', 'Sea-facing location']
  },
  {
    name: 'Golden Temple',
    location: 'Amritsar, Punjab',
    state: 'Punjab',
    description: 'Sri Harmandir Sahib, commonly known as the Golden Temple, is the holiest Gurdwara and spiritual center of Sikhism. The temple is built on a 67-foot square platform in the center of the Amrit Sarovar (Pool of Nectar). Its golden facade and serene atmosphere attract millions of visitors from all faiths.',
    deity: 'Guru Granth Sahib',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Golden_temple_pano.jpg/1280px-Golden_temple_pano.jpg',
    timings: { opening: '04:00 AM', closing: '10:00 PM' },
    specialFeatures: ['Langar (Free Kitchen)', 'Amrit Sarovar', 'Gold Plated', 'Akhand Path']
  }
];

const generateSlots = (templeId) => {
  const slotTypes = [
    { type: 'General', price: 50, capacity: 200 },
    { type: 'VIP', price: 300, capacity: 50 },
    { type: 'Special Pooja', price: 500, capacity: 30 },
    { type: 'Abhishekam', price: 1000, capacity: 15 }
  ];

  const timeSlots = [
    '06:00 AM - 08:00 AM',
    '08:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM',
    '06:00 PM - 08:00 PM'
  ];

  const slots = [];

  // Generate slots for next 7 days
  for (let day = 0; day < 7; day++) {
    const date = new Date();
    date.setDate(date.getDate() + day);
    date.setHours(0, 0, 0, 0);

    slotTypes.forEach(st => {
      // Pick 2-3 random time slots for each type
      const numSlots = Math.floor(Math.random() * 2) + 2;
      const shuffled = [...timeSlots].sort(() => 0.5 - Math.random());

      for (let i = 0; i < numSlots; i++) {
        slots.push({
          temple: templeId,
          date: new Date(date),
          timeSlot: shuffled[i],
          slotType: st.type,
          capacity: st.capacity,
          bookedCount: Math.floor(Math.random() * Math.floor(st.capacity * 0.4)),
          price: st.price,
          isActive: true
        });
      }
    });
  }

  return slots;
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Temple.deleteMany({});
    await DarshanSlot.deleteMany({});
    console.log('🗑️  Cleared existing temples and slots');

    // Create admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@darshanease.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@darshanease.com',
        password: 'admin123',
        role: 'ADMIN',
        phone: '9999999999'
      });
      console.log('👤 Admin user created (admin@darshanease.com / admin123)');
    }

    // Create demo user if not exists
    const demoExists = await User.findOne({ email: 'user@darshanease.com' });
    if (!demoExists) {
      await User.create({
        name: 'Demo User',
        email: 'user@darshanease.com',
        password: 'user123',
        role: 'USER',
        phone: '8888888888'
      });
      console.log('👤 Demo user created (user@darshanease.com / user123)');
    }

    // Seed temples
    const createdTemples = await Temple.insertMany(temples);
    console.log(`🛕 ${createdTemples.length} temples seeded`);

    // Seed slots for each temple
    let totalSlots = 0;
    for (const temple of createdTemples) {
      const slots = generateSlots(temple._id);
      await DarshanSlot.insertMany(slots);
      totalSlots += slots.length;
    }
    console.log(`🎫 ${totalSlots} darshan slots seeded`);

    console.log('\n✅ Database seeded successfully!');
    console.log('-----------------------------------');
    console.log('Admin Login: admin@darshanease.com / admin123');
    console.log('User Login:  user@darshanease.com / user123');
    console.log('-----------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
