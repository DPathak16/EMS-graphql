// Adds two sample employees, but only when the employees collection is empty.
// Run with: npm run seed
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Employee from './models/employee.js';
import { connectToDatabase } from './db.js';

dotenv.config();

const sampleEmployees = [
  {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    dateOfJoining: '2023-01-01',
    title: 'Manager',
    department: 'Engineering',
    employeeType: 'FullTime',
    currentStatus: true,
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    age: 25,
    dateOfJoining: '2022-05-15',
    title: 'Engineer',
    department: 'Engineering',
    employeeType: 'FullTime',
    currentStatus: true,
  },
];

await connectToDatabase();
const existing = await Employee.countDocuments();
if (existing > 0) {
  console.log(`Nothing added: the database already has ${existing} employee(s).`);
} else {
  await Employee.insertMany(sampleEmployees);
  console.log(`Added ${sampleEmployees.length} sample employees.`);
}
await mongoose.disconnect();
