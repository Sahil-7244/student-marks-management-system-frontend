import { Link, NavLink } from "react-router-dom";
import { pagePath } from "../constant/pagePath";

export const Navbar = () => {
  return (
    <>
      <div className="w-full h-14 bg-blue-300 flex items-center justify-center">
        <h1 className="text-2xl font-bold text-blue-900">
          Student Marks Management System
        </h1>
      </div>
      <div className="w-full px-8 py-1 text-blue-900 bg-blue-100 flex justify-center items-center gap-4">
        <NavLink to={pagePath.home} className={({ isActive }) =>
            `px-2 rounded font-semibold  ${isActive ? "border-b-2 border-b-blue-900" : "border-b-2 border-b-transparent hover:border-b-blue-400"}`}>
          Result
        </NavLink>
        <NavLink to={pagePath.addStudent} className={({ isActive }) =>
            `px-2 rounded font-semibold  ${isActive ? "border-b-2 border-b-blue-900" : "border-b-2 border-b-transparent hover:border-b-blue-400"}`}>
          Add-Student
        </NavLink>
        <NavLink to={pagePath.studentList} className={({ isActive }) =>
            `px-2 rounded font-semibold  ${isActive ? "border-b-2 border-b-blue-900" : "border-b-2 border-b-transparent hover:border-b-blue-400"}`}>
          Student-List
        </NavLink>
        <NavLink to={pagePath.manageSubject} className={({ isActive }) =>
            `px-2 rounded font-semibold  ${isActive ? "border-b-2 border-b-blue-900" : "border-b-2 border-b-transparent hover:border-b-blue-400"}`}>
          Manage-Subject
        </NavLink>
        
      </div>
    </>
  );
};
