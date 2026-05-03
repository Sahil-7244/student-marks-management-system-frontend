import { useNavigate } from "react-router-dom";
import { dialogTypes } from "../constant/dialogTypes";
import { pagePath } from "../constant/pagePath";

export const StudentListComp = ({studentList, setStudentData, setDialogueType, setIsOpen}:any) => {
    const navigate = useNavigate();
    return (
        <table className="border-collapse w-full">
          <thead>
            <tr>
              <th className="border border-gray-500 px-4 py-2">Roll No</th>
              <th className="border border-gray-500 px-4 py-2">
                Student Name
              </th>
              <th className="border border-gray-500 px-4 py-2">Class No</th>
              <th className="border border-gray-500 px-4 py-2">Age</th>
              <th className="border border-gray-500 px-4 py-2 w-[50px]">Action</th>
            </tr>
          </thead>
          <tbody> 
                {studentList.length>0? studentList.map((student: any, index: number) => {
                  return (
                    <tr key={index}>
                      <td className={`border border-gray-500 px-4 py-2`}>
                        {student.roleNo}
                      </td>
                      <td className={`border border-gray-500 px-4 py-2`}>
                        {student.firstName} {student.lastName}
                      </td>
                      <td className={`border border-gray-500 px-4 py-2`}>
                        {student.class}
                      </td>
                      <td className={`border border-gray-500 px-4 py-2`}>
                        {student.age}
                      </td>
                      <td className={`border border-gray-500 px-4 py-2`}>
                        <div className="flex items-center gap-2">
                        <button className="whitespace-nowrap bg-blue-500 hover:bg-blue-700 active:bg-blue-900 text-white text-sm px-1 py-1 rounded"
                        onClick={()=>navigate(`${pagePath.manageMarks}/${student.id}`)}
                        >
                          Manage Marks
                        </button>
                        <button className="bg-blue-500 hover:bg-blue-700 active:bg-blue-900 text-white text-sm px-1 py-1 rounded"
                        onClick={()=>{
                            setIsOpen(true);
                            setStudentData(student);
                            setDialogueType(dialogTypes.editStudent);
                        }}>
                          Edit
                        </button>
                        <button className="bg-red-500 hover:bg-red-700 active:bg-red-900 text-white text-sm px-1 py-1 rounded"
                        onClick={()=>{
                            setIsOpen(true);
                            setStudentData(student);
                            setDialogueType(dialogTypes.deleteStudent);
                        }}>
                          Delete
                        </button>
                        </div>
                      </td>
                    </tr>
                  );
                }):
                <tr><td colSpan={5} className="border border-gray-500 px-4 py-2 text-center">No Data Found</td></tr>
                }
          </tbody>
        </table>
      );
}