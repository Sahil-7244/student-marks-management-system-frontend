import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./customComponent/header";
import StudentList from "./pages/studentList";
import Result from "./pages/home";
import { pagePath } from "./constant/pagePath";
import AddStudent from "./pages/addStudent";
import ManageSubject from "./pages/manageSubject";
import ManageMarks from "./pages/manageMarks";

function App() {

  return (
    <>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path={pagePath.home} element={<Result />} />
        <Route path={pagePath.studentList} element={<StudentList />} />
        <Route path={pagePath.addStudent} element={<AddStudent />} />
        <Route path={pagePath.manageSubject} element={<ManageSubject />} />
        <Route path={`${pagePath.manageMarks}/:studentId`} element={<ManageMarks />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
