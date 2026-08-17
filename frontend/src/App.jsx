import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: ""
  });

  const API_URL = "http://localhost:5000";

  const getEmployees = async () => {
    const response = await axios.get(
      `${API_URL}/api/employees`
    );

    setEmployees(response.data);
  };

  useEffect(() => {
    getEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addEmployee = async (e) => {

    e.preventDefault();

    await axios.post(
      `${API_URL}/api/employees`,
      form
    );

    setForm({
      name: "",
      email: "",
      role: ""
    });

    getEmployees();
  };

   useEffect(() => {
    fetch(`${API_URL}/`)
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div style={{ padding: "40px" }}>

      <h1>Employee Management</h1>

      <form onSubmit={addEmployee}>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
        />

        <button type="submit">
          Add Employee
        </button>

      </form>

      <h2>Employees</h2>

      {employees.map((employee) => (

        <div key={employee.id}>

          <h3>{employee.name}</h3>

          <p>{employee.email}</p>

          <p>{employee.role}</p>

        </div>

      ))}

    </div>
    
  );
}

export default App;