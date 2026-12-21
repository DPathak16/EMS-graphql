import { GraphQLError } from 'graphql';

const employees = [
    {
      id: "1",
      firstName: "John",
      lastName: "Doe",
      age: 30,
      dateOfJoining: "2023-01-01",
      title: "Manager",
      department: "Engineering",
      employeeType: "FullTime",
      currentStatus: true,
    },
    {
      id: "2",
      firstName: "Jane",
      lastName: "Smith",
      age: 25,
      dateOfJoining: "2022-05-15",
      title: "Engineer",
      department: "Engineering",
      employeeType: "FullTime",
      currentStatus: true,
    },
  ];

  // Never reuse an ID: deriving it from employees.length collides after a delete.
  let nextId = Math.max(0, ...employees.map(employee => Number(employee.id))) + 1;

  // Every Employee field is non-null in the schema, so a null (or blank) value
  // stored here would make every later query that reads it fail.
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
      getAllEmployees: () => employees,
      getEmployeeById: (_, { id }) => employees.find(employee => employee.id === id),
      getEmployeesByTitle: (_, { title }) => employees.filter(employee => employee.title.includes(title)),
    },
    Mutation: {
      updateEmployee: (_, { id, ...changes }) => {
        const employeeIndex = employees.findIndex(employee => employee.id === id);
        if (employeeIndex === -1) {
          throw new Error("Employee not found");
        }
        assertNoEmptyFields(changes);
        // `changes` holds only the arguments the client sent, so fields it
        // left out keep their current values.
        employees[employeeIndex] = { ...employees[employeeIndex], ...changes };
        return employees[employeeIndex];
      },
      deleteEmployee: (_, { id }) => {
        const employeeIndex = employees.findIndex(employee => employee.id === id);
        if (employeeIndex === -1) {
          throw new Error("Employee not found");
        }
        employees.splice(employeeIndex, 1);
        return "Employee deleted successfully";
      },
      createEmployee: (_, { firstName, lastName, age, dateOfJoining, title, department, employeeType, currentStatus }) => {
        assertNoEmptyFields({ firstName, lastName, dateOfJoining, title, department, employeeType });
        const newEmployee = {
          id: String(nextId++),
          firstName,
          lastName,
          age,
          dateOfJoining,
          title,
          department,
          employeeType,
          currentStatus,
        };
        employees.push(newEmployee);
        return newEmployee;
      },
    },
  };
  