import { useState, useEffect, useRef } from "react";
import employeesData from "./data/employees";
import SearchBar from "./components/Search/SearchBar";
import EmployeeList from "./components/Employee/EmployeeList";
import MouseTracker from "./components/MouseTracker/MouseTracker";
import Card from "./components/Layout/Card";
import withLogger from "./hoc/withLogger";

const LoggedEmployeeList = withLogger(EmployeeList);

const App = () => {
  const [search, setSearch] = useState("");
  const [showEmployees, setShowEmployees] = useState(true);

  const inputRef = useRef(null);

  useEffect(() => {
    console.log("Dashboard Mounted");

    inputRef.current.focus();

    return () => {
      console.log("Dashboard Unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("Employee List Updated");
  }, [search]);

  const filteredEmployees = employeesData.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h1>Employee Dashboard</h1>

      <SearchBar search={search} setSearch={setSearch} inputRef={inputRef} />

      <button onClick={() => setShowEmployees(!showEmployees)}>
        {showEmployees ? "Hide" : "Show"}
      </button>

      {showEmployees && <LoggedEmployeeList employees={filteredEmployees} />}

      <MouseTracker
        render={(position) => (
          <Card>
            <h3>Mouse Position</h3>
            <p>
              X:
              {position.x}
            </p>
            <p>
              Y:
              {position.y}
            </p>
          </Card>
        )}
      />
    </div>
  );
};

export default App;
