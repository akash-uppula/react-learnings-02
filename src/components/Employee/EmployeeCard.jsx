import Card from "../Layout/Card";

const EmployeeCard = ({ employee }) => {
  const { name, role, department, email, salary } = employee;

  return (
    <Card>
      <h2>{name}</h2>
      <p>{role}</p>
      <p>{department}</p>
      <p>{email}</p>
      <p>${salary}</p>
    </Card>
  );
};

export default EmployeeCard;
