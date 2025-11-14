import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    api.get(`/employees/${id}`).then((res) => {
      setForm({
        name: res.data.name,
        email: res.data.email,
        department: res.data.department,
      });
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/employees/${id}`, form);
    navigate("/");
  };

  return (
    <div className="form-card">
      <h2 className="page-title">Sửa nhân viên</h2>

      <form onSubmit={handleSubmit}>
        <label>Tên nhân viên</label>
        <input
          className="form-input"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          className="form-input"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <label>Phòng ban</label>
        <input
          className="form-input"
          name="department"
          value={form.department}
          onChange={handleChange}
        />

        <button className="form-btn">Cập nhật</button>
      </form>
    </div>
  );
};

export default EditEmployee;
