import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ employees }) => {
  return (
    <>
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </>
  );
};

export default EmployeeList;
