import { dialogTypes } from "../constant/dialogTypes";

export const SubjectTable = ({subjectList, setSubjectData, setDialogueType, setIsOpen}:any) => {
    return (
         <table className="border-collapse w-full">
                      <thead>
                        <tr>
                          <th className="border border-gray-500 px-4 py-2">Sr No.</th>
                          <th className="border border-gray-500 px-4 py-2">Subject Name</th>
                          <th className="border border-gray-500 px-4 py-2">
                            Class No
                          </th>
                          <th className="border border-gray-500 px-4 py-2">Action</th>
                        </tr>
                      </thead>
                      <tbody> 
                            {subjectList && subjectList.length>0? subjectList.map((subject: any, index: number) => {
                              return (
                                <tr key={index}>
                                  <td className={`border border-gray-500 px-4 py-2`}>
                                    {index+1}
                                  </td>
                                  <td className={`border border-gray-500 px-4 py-2`}>
                                    {subject.name}
                                  </td>
                                  <td className={`border border-gray-500 px-4 py-2`}>
                                    {subject.class}
                                  </td>
                                  <td className={`border border-gray-500 px-4 py-2`}>
                                    <div className="flex items-center gap-2">
                                    <button className="bg-blue-500 hover:bg-blue-700 active:bg-blue-900 text-white text-sm px-1 py-1 rounded"
                                     onClick={()=>{
                                         setIsOpen(true);
                                         setSubjectData(subject);
                                         setDialogueType(dialogTypes.editSubject);
                                     }}
                                    >
                                      Edit
                                    </button>
                                    <button className="bg-red-500 hover:bg-red-700 active:bg-red-900 text-white text-sm px-1 py-1 rounded"
                                     onClick={()=>{
                                         setIsOpen(true);
                                         setSubjectData(subject);
                                         setDialogueType(dialogTypes.deleteSubject);
                                     }}
                                    >
                                      Delete
                                    </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            }):
                            <tr><td colSpan={4} className="border border-gray-500 px-4 py-2 text-center">No Subjects Found</td></tr>
                            }
                      </tbody>
                    </table>
    );
};