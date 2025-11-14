import { useState } from "react"
import api from "../api/axiosClient"
import { useNavigate } from "react-router-dom"

const CreateEmployee = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: ""
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await api.post("/employees", form)
    navigate("/")
  }

  return (
    <div className="form-card">

      <h2 className="page-title" style={{ fontSize: "28px" }}>
        Thêm nhân viên
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Tên nhân viên</label>
        <input className="form-input" name="name" onChange={handleChange} />

        <label>Email</label>
        <input className="form-input" name="email" onChange={handleChange} />

        <label>Phòng ban</label>
        <input className="form-input" name="department" onChange={handleChange} />

        <button className="form-btn">Lưu nhân viên</button>
      </form>

    </div>
  )
}

export default CreateEmployee
