import mongoose from 'mongoose';
import { GraphQLError } from 'graphql';
import Employee from '../models/employee.js';

const notFound = () =>
  new GraphQLError('Employee not found', { extensions: { code: 'NOT_FOUND' } });

// Turn Mongoose's validation and cast errors into messages the client can show.
// Anything else (such as a lost database connection) is passed on unchanged.
const toClientError = (error) => {
  if (error instanceof mongoose.Error.ValidationError) {
    const message = Object.values(error.errors).map(e => e.message).join(' ');
    return new GraphQLError(message, { extensions: { code: 'BAD_USER_INPUT' } });
  }
  if (error instanceof mongoose.Error.CastError) {
    return new GraphQLError(`Invalid value for ${error.path}`, { extensions: { code: 'BAD_USER_INPUT' } });
  }
  return error;
};

// Only a 24-character hex string can be an employee ID; anything else matches nothing.
const isEmployeeId = (id) => mongoose.isObjectIdOrHexString(id);

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const getAllEmployees = () => Employee.find().sort({ _id: 1 }).exec();

export const getEmployeeById = async (id) => {
  if (!isEmployeeId(id)) return null;
  return Employee.findById(id).exec();
};

export const getEmployeesByTitle = (title) =>
  Employee.find({ title: { $regex: escapeRegex(title) } }).sort({ _id: 1 }).exec();

export const createEmployee = async (employeeData) => {
  try {
    return await Employee.create(employeeData);
  } catch (error) {
    throw toClientError(error);
  }
};

export const updateEmployee = async (id, changes) => {
  if (!isEmployeeId(id)) throw notFound();
  let updatedEmployee;
  try {
    updatedEmployee = await Employee.findByIdAndUpdate(id, changes, { new: true, runValidators: true });
  } catch (error) {
    throw toClientError(error);
  }
  if (!updatedEmployee) throw notFound();
  return updatedEmployee;
};

export const deleteEmployee = async (id) => {
  if (!isEmployeeId(id)) throw notFound();
  const deletedEmployee = await Employee.findByIdAndDelete(id);
  if (!deletedEmployee) throw notFound();
  return 'Employee deleted successfully';
};
