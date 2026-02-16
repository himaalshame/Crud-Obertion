import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'

const StudentTable = () => {

  const [students, setStudents] = useState("");

  const navigate = useNavigate()
  const DisplayDetails = (id)=>{
    navigate("/student/view/"+id);
  }

  const EditDetails = (id) =>{
    navigate("/student/edit/"+id);
  }

  const DeleteDetails = (id)=>{
    if(window.confirm("Are you sure want to delete")){
      fetch("http://localhost:5000/students/"+id , {
        method:'DELETE',
      })
      .then((res)=>{
        alert("Removed Student Data successfully");
        window.location.reload()
      })
      .catch((err)=>console.log(err.message))
    }
  }


  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.log(err.message))

  }, [])

  return (
    <div className='container'>
      <h2>student Records</h2>
      <div className='table-container' >
        <Link to="/student/create" className='btn btn-add' >Add new Student</Link>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Place</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>



          <tbody>
            {
              students && students.map((item , index) =>( 
                <tr key={item.id} >
                  <td>{index+1}</td>
                  <td>{item.name}</td>
                  <td>{item.place}</td>
                  <td>{item.phone}</td>
                  <td key={item.id} >
                    <button href="" onClick={()=>DisplayDetails(item.id)} className='btn btn-info '>View</button>
                    <button href="" onClick={()=>EditDetails(item.id)} className='btn btn-primary'>Edit</button>
                    <button onClick={()=>DeleteDetails(item.id)} href="" className='btn btn-danger '>Delete</button>
                  </td>
                </tr>

              ))
            }

          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentTable
