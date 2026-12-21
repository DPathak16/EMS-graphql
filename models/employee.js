import mongoose from 'mongoose';

const requiredString = { type: String, required: true, trim: true };

// Every field is non-null in the GraphQL schema, so all of them are required here.
const employeeSchema = new mongoose.Schema({
  firstName: requiredString,
  lastName: requiredString,
  age: {
    type: Number,
    required: true,
    min: [20, 'Age must be between 20 and 70'],
    max: [70, 'Age must be between 20 and 70'],
  },
  dateOfJoining: { type: Date, required: true },
  title: requiredString,
  department: requiredString,
  employeeType: requiredString,
  currentStatus: { type: Boolean, required: true, default: true },
});

const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;
