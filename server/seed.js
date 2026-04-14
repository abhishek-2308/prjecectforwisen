import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import Seat from './models/Seat.js';
import SystemConfig from './models/SystemConfig.js';
import Holiday from './models/Holiday.js';
import { addDays, previousMonday, format } from 'date-fns';

dotenv.config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/seat_booking';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB. Clearing old data...');
    
    await User.deleteMany({});
    await Seat.deleteMany({});
    await SystemConfig.deleteMany({});
    await Holiday.deleteMany({});
    
    console.log('Creating System Config...');
    const lastMonday = previousMonday(new Date());
    await SystemConfig.create({ cycleStartDate: lastMonday });
    
    console.log('Creating Seats...');
    const seats = [];
    // 40 Fixed Seats
    for (let i = 1; i <= 40; i++) {
      const batchId = (i <= 20) ? 1 : 2; // Actually both batches use the same seats logically but spec says:
      // "Batch 1: ... seats 1-40. Batch 2: shares same physical seats on alternating days"
      // So seats don't really have a batchId unless it's strictly assigned.
      // Wait, "40 fixed assigned to squads". Every seat has a fixed ID. Since they SHARE the 40 seats,
      // the seat model doesn't need batchId if it's the same 40 seats.
      // Let's assign squadId 1 to 5 based on seat number.
      let squadId = Math.ceil(i / 8);
      seats.push({ seatNumber: i, type: 'fixed', batchId: null, squadId });
    }
    // 10 Floater Seats
    for (let i = 41; i <= 50; i++) {
      seats.push({ seatNumber: i, type: 'floater', batchId: null, squadId: null });
    }
    const createdSeats = await Seat.insertMany(seats);
    
    console.log('Creating Users...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    
    // Admin
    await User.create({
      name: 'Admin User', email: 'admin@test.com', password: hashedPassword, role: 'admin'
    });
    
    // Employees
    const users = [];
    for (let batch = 1; batch <= 2; batch++) {
      for (let employee = 1; employee <= 5; employee++) {
        // Just assigning 5 employees per batch for demo
        let seatNum = employee; // Simple mapping
        let seat = createdSeats.find(s => s.seatNumber === seatNum);
        users.push({
          name: `Employee B${batch} N${employee}`,
          email: `b${batch}e${employee}@test.com`,
          password: hashedPassword,
          role: 'employee',
          batchId: batch,
          squadId: 1,
          assignedSeatId: seat._id
        });
      }
    }
    await User.insertMany(users);
    
    console.log('Creating Holidays...');
    const holidays = [
      { date: format(addDays(new Date(), 3), 'yyyy-MM-dd'), name: 'Upcoming Holiday 1' },
      { date: format(addDays(new Date(), 10), 'yyyy-MM-dd'), name: 'Upcoming Holiday 2' }
    ];
    await Holiday.insertMany(holidays);
    
    console.log('Seeding Complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedDatabase();
