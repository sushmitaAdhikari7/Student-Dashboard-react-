import React,{useEffect,useState} from 'react' 
import './Details.css'
import useFetch  from '../components/hooks/useFetch';
function details() {
  
  // // 1. Data State
  // const [students, setStudents] = useState([
  //   { id: 1, name: "John Doe", roll: "101", year: "2023", sem: "4th", program: "CS", status: "Pass" },
  //   { id: 2, name: "Jane Smith", roll: "102", year: "2023", sem: "4th", program: "CS", status: "Fail" },
  //   { id: 3, name: "Mike Ross", roll: "105", year: "2022", sem: "6th", program: "Law", status: "Pass" },
  // ]);
  


  const { fetchAll, addStudent, deleteStudent, loading } = useFetch();
  const [students, setStudents] = useState([]); // Start with empty array


  // --- 1. INITIAL LOAD FROM DJANGO ---
    useEffect(() => {
      loadData();
    }, []);

    const loadData = async () => {
      const data = await fetchAll();
      if (data) setStudents(data);
    };

    {console.log(students)}



  const [statusFilter,setStatusFilter]= useState('');
  const [activeModel,setModelactive]= useState(false);

  const openAdd=()=>{
    setModelactive(true);
  };

  // Delete
  const handleDelete=(id)=>{
    const newStudents= students.filter((student)=>{
      return student.id !== id
    })
    setStudents(newStudents)
  }
    
  // 4. Form State
  const initialFormState = { name: '', roll: '', year: '', sem: '', program: '', status: 'Pass' };
  const [formData, setFormData] = useState(initialFormState);

  // handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add student
  const handleSubmit = (e) =>{
    e.preventDefault(); 
    const newStudent = { ...formData, id: Date.now() };
    setStudents([...students, newStudent]);
    setFormData(initialFormState)
    setModelactive(false)
  }

  return (
    <div className="details-container">

      <div className="details-header">    
        <h1>Student Details</h1>
        <button 
          className="add-btn"
          onClick={openAdd}
        >
          Add Student
        </button>
      </div>
        
      {/* Filter */}
      <div className="filters-bar">
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="">All Students</option>
            <option value="Pass">Pass</option>
            <option value="Fail">Fail</option>
          </select>
        </div>
        {setStatusFilter &&
        <button className="reset-btn"
        onClick={()=> setStatusFilter("")}>Clear Filter</button>}
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Enroll Year</th>
              <th>Semester</th>
              <th>Program</th>
              <th>Status</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students
              .filter(student => statusFilter ? student.status === statusFilter : true)
              .map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.roll}</td>
                  <td>{student.year}</td>
                  <td>{student.sem}</td>
                  <td>{student.program}</td>
                  <td>
                    <span className={`status-badge ${student.status}`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="action-cell">
                    <button className="action-btn view-btn">View</button>
                    <button className="action-btn edit-btn">Edit</button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={()=> handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {activeModel && (
        <div className="modal-overlay">
          <div className="modal-content">
            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  value={formData.name} 
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Roll No</label>
                  <input 
                    type="text" 
                    name="roll" 
                    required 
                    value={formData.roll} 
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Year</label>
                  <input 
                    type="number" 
                    name="year" 
                    required 
                    value={formData.year} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Semester</label>
                  <input 
                    type="text" 
                    name="sem" 
                    required 
                    value={formData.sem} 
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Program</label>
                  <input 
                    type="text" 
                    name="program" 
                    required 
                    value={formData.program} 
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select 
                  name="status" 
                  value={formData.status} 
                  onChange={handleInputChange}
                >
                  <option value="Pass">Pass</option>
                  <option value="Fail">Fail</option>
                </select>
              </div>

              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn cancel-btn" 
                  onClick={() => setModelactive(false)}
                >
                  Cancel
                </button>

                <button 
                  type="submit" 
                  className="btn submit-btn"
                >
                  Add
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default details
