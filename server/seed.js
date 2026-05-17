require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Worker = require('./models/Worker');
const Booking = require('./models/Booking');
const Review = require('./models/Review');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-service-finder';

const workerData = [
  {
    name: 'Rajesh Kumar',
    email: 'rajesh@demo.com',
    password: 'password123',
    phone: '+91 98765 43210',
    bio: 'Expert electrician with 12 years of experience in residential and commercial wiring.',
    skills: ['Wiring', 'Circuit Repair', 'Panel Installation', 'LED Setup'],
    services: ['electrician'],
    experience: 12,
    pricing: { hourly: 500, minimum: 300, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.2090, 28.6139], address: 'Connaught Place, New Delhi' },
    availability: { isAvailable: true, workingHours: { start: '08:00', end: '20:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
    rating: 4.8, reviewCount: 124, completedJobs: 340, verified: true,
  },
  {
    name: 'Priya Sharma',
    email: 'priya@demo.com',
    password: 'password123',
    phone: '+91 98765 43211',
    bio: 'Professional plumber specializing in modern bathroom fittings and pipeline solutions.',
    skills: ['Pipe Fitting', 'Leak Repair', 'Bathroom Installation', 'Water Heater'],
    services: ['plumber'],
    experience: 8,
    pricing: { hourly: 450, minimum: 250, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.2273, 28.6353], address: 'Karol Bagh, New Delhi' },
    availability: { isAvailable: true, workingHours: { start: '09:00', end: '19:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
    rating: 4.6, reviewCount: 89, completedJobs: 210, verified: true,
  },
  {
    name: 'Amit Patel',
    email: 'amit@demo.com',
    password: 'password123',
    phone: '+91 98765 43212',
    bio: 'AC repair and installation specialist. All brands serviced with genuine parts.',
    skills: ['AC Installation', 'Gas Refill', 'Compressor Repair', 'Duct Cleaning'],
    services: ['ac-repair'],
    experience: 10,
    pricing: { hourly: 600, minimum: 400, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.1855, 28.5672], address: 'Dwarka, New Delhi' },
    availability: { isAvailable: true, workingHours: { start: '08:00', end: '21:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'] },
    rating: 4.9, reviewCount: 156, completedJobs: 420, verified: true,
  },
  {
    name: 'Suresh Verma',
    email: 'suresh@demo.com',
    password: 'password123',
    phone: '+91 98765 43213',
    bio: 'Master carpenter creating custom furniture and doing home woodwork repairs.',
    skills: ['Furniture Making', 'Wood Polish', 'Door Repair', 'Modular Kitchen'],
    services: ['carpenter'],
    experience: 15,
    pricing: { hourly: 550, minimum: 350, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.2507, 28.5733], address: 'Lajpat Nagar, New Delhi' },
    availability: { isAvailable: true, workingHours: { start: '09:00', end: '18:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
    rating: 4.7, reviewCount: 98, completedJobs: 280, verified: true,
  },
  {
    name: 'Meena Devi',
    email: 'meena@demo.com',
    password: 'password123',
    phone: '+91 98765 43214',
    bio: 'Professional home and office cleaning service. Eco-friendly products used.',
    skills: ['Deep Cleaning', 'Sofa Cleaning', 'Kitchen Cleaning', 'Sanitization'],
    services: ['cleaner'],
    experience: 6,
    pricing: { hourly: 350, minimum: 200, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.3091, 28.5918], address: 'Noida Sector 18' },
    availability: { isAvailable: true, workingHours: { start: '07:00', end: '17:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
    rating: 4.5, reviewCount: 67, completedJobs: 190, verified: true,
  },
  {
    name: 'Vikram Singh',
    email: 'vikram@demo.com',
    password: 'password123',
    phone: '+91 98765 43215',
    bio: 'Interior and exterior painting specialist. Textured walls and designer finishes.',
    skills: ['Wall Painting', 'Texture', 'Waterproofing', 'POP Work'],
    services: ['painter'],
    experience: 11,
    pricing: { hourly: 480, minimum: 300, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.0688, 28.4595], address: 'Gurgaon Sector 29' },
    availability: { isAvailable: true, workingHours: { start: '08:00', end: '18:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
    rating: 4.4, reviewCount: 45, completedJobs: 150, verified: true,
  },
  {
    name: 'Ravi Tiwari',
    email: 'ravi@demo.com',
    password: 'password123',
    phone: '+91 98765 43216',
    bio: 'Experienced auto mechanic. Cars, bikes, and commercial vehicles.',
    skills: ['Engine Repair', 'Oil Change', 'Brake Service', 'Denting'],
    services: ['mechanic'],
    experience: 14,
    pricing: { hourly: 700, minimum: 500, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.2167, 28.6667], address: 'Rohini, New Delhi' },
    availability: { isAvailable: false, workingHours: { start: '09:00', end: '20:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
    rating: 4.3, reviewCount: 78, completedJobs: 310, verified: true,
  },
  {
    name: 'Anita Gupta',
    email: 'anita@demo.com',
    password: 'password123',
    phone: '+91 98765 43217',
    bio: 'Pest control expert. Termite, cockroach, and mosquito treatment.',
    skills: ['Termite Control', 'Cockroach Treatment', 'Bed Bug Removal', 'Mosquito Fogging'],
    services: ['pest-control'],
    experience: 7,
    pricing: { hourly: 400, minimum: 300, currency: 'INR' },
    location: { type: 'Point', coordinates: [77.3510, 28.6280], address: 'Indirapuram, Ghaziabad' },
    availability: { isAvailable: true, workingHours: { start: '09:00', end: '18:00' }, workingDays: ['Monday','Tuesday','Wednesday','Thursday','Friday'] },
    rating: 4.6, reviewCount: 52, completedJobs: 160, verified: true,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Worker.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});

    // Create demo user
    const user = await User.create({
      name: 'Demo User',
      email: 'user@demo.com',
      password: 'password123',
      phone: '+91 99999 88888',
      location: { type: 'Point', coordinates: [77.2090, 28.6139], address: 'Central Delhi' },
    });
    console.log('👤 Demo user created: user@demo.com / password123');

    // Create workers
    for (const data of workerData) {
      await Worker.create(data);
    }
    console.log(`🔧 ${workerData.length} demo workers created`);

    // Create sample bookings
    const workers = await Worker.find({});
    const bookingStatuses = ['pending', 'accepted', 'completed', 'completed'];
    for (let i = 0; i < 4; i++) {
      await Booking.create({
        user: user._id,
        worker: workers[i]._id,
        service: workers[i].services[0],
        date: new Date(Date.now() + (i + 1) * 86400000),
        notes: `Sample booking for ${workers[i].services[0]} service`,
        address: 'Central Delhi',
        status: bookingStatuses[i],
        price: workers[i].pricing.hourly,
      });
    }
    console.log('📋 4 sample bookings created');

    // Create sample reviews for completed bookings
    const completedBookings = await Booking.find({ status: 'completed' });
    for (const booking of completedBookings) {
      await Review.create({
        user: user._id,
        worker: booking.worker,
        booking: booking._id,
        rating: Math.floor(Math.random() * 2) + 4,
        comment: 'Excellent service! Very professional and punctual. Highly recommended.',
      });
    }
    console.log('⭐ Sample reviews created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('📌 Login credentials:');
    console.log('   User: user@demo.com / password123');
    console.log('   Worker: rajesh@demo.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDB();
