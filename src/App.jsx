import React from 'react'
import "./app.css"
import { BrowserRouter, Route, Routes } from 'react-router'
import StudentTable from './components/StudentTable'
import CreateStudent from './components/CreateStudent'
import EditStudent from './components/EditStudent'
import ViewDetails from './components/ViewDetails'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<StudentTable/>} ></Route>
      <Route path='/student/create' element={<CreateStudent/>} ></Route>
      <Route path='/student/edit/:studentid' element= {<EditStudent />} ></Route>
      <Route path='/student/view/:studentid' element= {<ViewDetails />} ></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App

