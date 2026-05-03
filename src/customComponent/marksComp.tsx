import { useState } from "react";
import { MarksTable } from "./marksTable";
import { toast } from "sonner";
import axios from "axios";
import { baseUrl, endPoints } from "../config/endpoints";

export const MarksComp = ({
    studentId,
  studentData,
  subjectList,
  setStudentData,
  setDialogueType,
  setIsOpen,
  setMarksData,
  subjectLoading
}: any) => {
  const [subjectsMarksData, setSubjectsMarksData] = useState<any>([]);
  const [addMarksLoading, setAddMarksLoading] = useState(false);
  const availableSubjects = subjectList.filter((sub: any) => {
    const alreadySelected = subjectsMarksData.some(
      (s: any) => Number(s.subjectId) === sub.id,
    );

    const alreadyAssigned = studentData.allMarks.some(
      (m: any) => m.subject.id === sub.id,
    );

    return !alreadySelected && !alreadyAssigned;
  });

  const handleAddMarks = async () => {
    setAddMarksLoading(true);
    try {
      const marks = await axios.post(`${baseUrl}${endPoints.marks}`,
        {
            subjectMarksData:subjectsMarksData.map((mark:any)=>({
                ...mark,
                obtainedMarks:Number(mark.obtainedMarks) || null, 
                totalMarks:Number(mark.totalMarks) || null})),
            studentId:Number(studentId)
        },
      );
      if (marks.data.statusCode === 200) {
        setStudentData((prev:any)=>({...prev,allMarks:[...prev.allMarks,...marks.data.results]}));
        toast.success(marks?.data?.message || "Marks added successfully");
        setSubjectsMarksData([]);
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setAddMarksLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2">
        <div className="flex items-center gap-2">
          <label className="font-bold">Name:</label>
          <label>
            {studentData?.firstName} {studentData?.lastName}
          </label>
        </div>
        <div className="flex items-center gap-2">
          <label className="font-bold">Roll No:</label>
          <label>{studentData?.roleNo}</label>
        </div>
        <div className="flex items-center gap-2">
          <label className="font-bold">Age:</label>
          <label>{studentData?.age}</label>
        </div>
        <div className="flex items-center gap-2">
          <label className="font-bold">Class No:</label>
          <label>{studentData?.class}</label>
        </div>
      </div>

      <MarksTable
        studentData={studentData}
        setMarksData={setMarksData}
        setDialogueType={setDialogueType}
        setIsOpen={setIsOpen}
      />

      {subjectsMarksData.map((_subject: any, index: number) => {
        return (
          <div
            key={index}
            className="space-y-2 border p-1 rounded flex items-center gap-2"
          >
            <div className="flex flex-col gap-2">
              <label className="whitespace-nowrap font-semibold">
                Subject {index + 1}:{" "}
              </label>
              <select
                value={subjectsMarksData[index]?.subjectId || ""}
                onChange={(e) => {
                  const updated = [...subjectsMarksData];
                  updated[index].subjectId = Number(e.target.value);
                  setSubjectsMarksData(updated);
                }}
              >
                <option value="">Select Subject</option>

                {subjectLoading ? <option disabled={true}>Loading...</option> : subjectList
                  .filter((sub: any) => {
                    const alreadySelected = subjectsMarksData.some(
                      (s: any, i: number) =>
                        i !== index && Number(s.subjectId) === sub.id,
                    );

                    const alreadyAssigned = studentData.allMarks.some(
                      (m: any) => m.subject.id === sub.id,
                    );

                    return !alreadySelected && !alreadyAssigned;
                  })
                  .map((sub: any) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="whitespace-nowrap font-semibold">
                obtained Marks:{" "}
              </label>
              <input
                type="text"
                className="px-2 border border-gray-500 rounded"
                value={subjectsMarksData[index]?.obtainedMarks || ""}
                onChange={(e) => {
                  const updatedSubjects = [...subjectsMarksData];
                  updatedSubjects[index].obtainedMarks = e.target.value;
                  setSubjectsMarksData(updatedSubjects);
                }}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="whitespace-nowrap font-semibold">
                total Marks:{" "}
              </label>
              <input
                type="text"
                className="px-2 border border-gray-500 rounded"
                value={subjectsMarksData[index]?.totalMarks || ""}
                onChange={(e) => {
                  const updatedSubjects = [...subjectsMarksData];
                  updatedSubjects[index].totalMarks = e.target.value;
                  setSubjectsMarksData(updatedSubjects);
                }}
              />
            </div>
            <div className="flex gap-2 bg-red-100">
              <button
                className="bg-red-900 h-8 w-8  rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
                onClick={() => {
                  setSubjectsMarksData((prev: any) => {
                    const updatedSubjects = [...prev];
                    updatedSubjects.splice(index, 1);
                    return updatedSubjects;
                  });
                }}
              >
                X
              </button>
              {availableSubjects?.length > 0 && (
                <button
                  className="bg-blue-900 h-8 w-8  rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
                  onClick={() => {
                    setSubjectsMarksData((prev: any) => {
                      const updatedSubjects = [...prev];
                      updatedSubjects.splice(index + 1, 0, {
                        subjectId: undefined,
                        obtainedMarks: undefined,
                        totalMarks: undefined,
                      });
                      return updatedSubjects;
                    });
                  }}
                >
                  +
                </button>
              )}
            </div>
          </div>
        );
      })}
      {subjectsMarksData.length === 0 && (
        <button
          className="px-4 py-1 bg-blue-900 rounded font-semibold text-sm text-white hover:scale-105 active:scale-95 transition duration-300"
          onClick={() => {
            setSubjectsMarksData((prev: any) => {
              return [
                ...prev,
                {
                  subjectId: undefined,
                  obtainedMarks: undefined,
                  totalMarks: undefined,
                },
              ];
            });
          }}
        >
          Add Subject Marks
        </button>
      )}
      {subjectsMarksData.length > 0 && (
        <button
          className="w-full px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
          onClick={handleAddMarks}
          disabled={addMarksLoading}
        >
          {addMarksLoading ? "Adding..." : "Add Marks"}
        </button>
      )}
    </div>
  );
};
