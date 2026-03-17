const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Dentist = require('./models/Dentist');
const Appointment = require('./models/Appointment');

const dummyDentists = [
  {
    photo: 'https://i.pravatar.cc/150?img=47',
    name: 'Dr. Ayesha Khan',
    qualification: 'BDS, MDS (Endodontics)',
    experience: 8,
    clinicName: 'ClearDent Dental Studio',
    address: '22, Banjara Hills, Road No. 12',
    location: 'Hyderabad',
  },
  {
    photo: 'https://i.pravatar.cc/150?img=13',
    name: 'Dr. Rahul Verma',
    qualification: 'BDS, MDS (Orthodontics)',
    experience: 11,
    clinicName: 'SmilePro Clinic',
    address: '5, Koramangala 7th Block',
    location: 'Bangalore',
  },
  {
    photo: 'https://i.pravatar.cc/150?img=8',
    name: 'Dr. Kiran Reddy',
    qualification: 'BDS',
    experience: 6,
    clinicName: 'OrthoPlus Dental Centre',
    address: '78, Jubilee Hills, Road No. 36',
    location: 'Hyderabad',
  },
];

const dummyAppointments = [
  {
    patientName: 'Arun Kumar',
    age: 28,
    gender: 'Male',
    appointmentDate: '2026-03-20',
    dentistName: 'Dr. Ayesha Khan',
    clinicName: 'ClearDent Dental Studio',
  },
  {
    patientName: 'Sneha Patel',
    age: 35,
    gender: 'Female',
    appointmentDate: '2026-03-22',
    dentistName: 'Dr. Rahul Verma',
    clinicName: 'SmilePro Clinic',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Dentist.deleteMany({});
    await Appointment.deleteMany({});
    console.log(' Cleared existing records');

    await Dentist.insertMany(dummyDentists);
    await Appointment.insertMany(dummyAppointments);

    console.log('Database Seeded Perfectly!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
