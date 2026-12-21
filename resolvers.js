import { GraphQLError } from 'graphql';
import * as employees from './controllers/employee.js';

// Every Employee field is non-null in the schema, so reject null or blank
// values with a message that names the fields.
const assertNoEmptyFields = (fields) => {
  const emptyFields = Object.keys(fields).filter(field => {
    const value = fields[field];
    return value === null || (typeof value === 'string' && value.trim() === '');
  });
  if (emptyFields.length > 0) {
    throw new GraphQLError(`These fields cannot be empty: ${emptyFields.join(', ')}`, {
      extensions: { code: 'BAD_USER_INPUT' },
    });
  }
};

export const resolvers = {
  Query: {
    getAllEmployees: () => employees.getAllEmployees(),
    getEmployeeById: (_, { id }) => employees.getEmployeeById(id),
    getEmployeesByTitle: (_, { title }) => employees.getEmployeesByTitle(title),
  },
  Mutation: {
    updateEmployee: (_, { id, ...changes }) => {
      // `changes` holds only the arguments the client sent, so fields it
      // left out keep their current values.
      assertNoEmptyFields(changes);
      return employees.updateEmployee(id, changes);
    },
    deleteEmployee: (_, { id }) => employees.deleteEmployee(id),
    createEmployee: (_, employeeData) => {
      assertNoEmptyFields(employeeData);
      return employees.createEmployee(employeeData);
    },
  },
  Employee: {
    id: (employee) => employee._id.toString(),
    // Stored as a Date; the API and the frontend's date inputs use YYYY-MM-DD.
    dateOfJoining: (employee) => employee.dateOfJoining.toISOString().slice(0, 10),
  },
};
