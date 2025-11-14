import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { Link } from "react-router-dom";

const Employees = () => {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = () => {
    api.get("/employees").then((res) => setEmployees(res.data));
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const deleteEmployee = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      await api.delete(`/employees/${id}`);
      loadEmployees(); // load lại danh sách
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Danh sách nhân viên</h1>

      <Link to="/create" className="btn-primary">+ Thêm nhân viên</Link>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Email</th>
            <th>Phòng ban</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>Chưa có nhân viên!</td>
            </tr>
          ) : (
            employees.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.department}</td>
                <td>
                  <Link
                    to={`/edit/${e.id}`}
                    className="btn-primary"
                    style={{ marginRight: "10px" }}
                  >
                    Sửa
                  </Link>

                  <button
                    className="btn-danger"
                    onClick={() => deleteEmployee(e.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Employees;
