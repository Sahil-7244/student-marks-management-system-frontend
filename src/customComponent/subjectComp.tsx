import { useState } from "react";
import { SubjectTable } from "./subjectTable";
import { toast } from "sonner";
import axios from "axios";
import { baseUrl, endPoints } from "../config/endpoints";

export const SubjectComp = ({ subjectList, setSubjectList, classNo, setSubjectData, setDialogueType, setIsOpen }: any) => {
  const [subjectsData, setSubjectsData] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  const handleAddSubject = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${baseUrl}${endPoints.subject}`, {
        subjectsdata: subjectsData,
        classNo: classNo,
      });
      if (res.data.statusCode === 200) {
        toast.success(res.data.message);
        setSubjectsData([]);
        setSubjectList((prev:any)=>[...prev,...res.data.results]);
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
    finally{
      setLoading(false);
    }
  }
  return (
    <div className="space-y-2">
      {subjectsData.map((_subject: any, index: number) => {
        return (
          <div key={index} className="flex gap-2">
            <label className="font-semibold">Subject {index + 1}: </label>
            <input
              type="text"
              className="px-2 border border-gray-500 rounded"
              value={subjectsData[index]}
              onChange={(e) => {
                const updatedSubjects = [...subjectsData];
                updatedSubjects[index] = e.target.value;
                setSubjectsData(updatedSubjects);
              }}
            />
            <button
              className="bg-red-900 px-2 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
              onClick={() => {
                setSubjectsData((prev: any) => {
                  const updatedSubjects = [...prev];
                  updatedSubjects.splice(index, 1);
                  return updatedSubjects;
                });
              }}
            >
              X
            </button>
            <button
              className="bg-blue-900 px-2 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
              onClick={() => {
                setSubjectsData((prev: any) => {
                  const updatedSubjects = [...prev];
                  updatedSubjects.splice(index + 1, 0, "");
                  return updatedSubjects;
                });
              }}
            >
              +
            </button>
          </div>
        );
      })}
      {subjectsData.length===0 && <button
        className="px-4 py-1 bg-blue-900 rounded font-semibold text-sm text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={() => {
          setSubjectsData((prev: any) => {
            return [...prev, ""];
          });
        }}
      >
        Add Subject Field
      </button>}
      {subjectsData.length>0 && <button
        className="w-full px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={handleAddSubject}
        disabled={loading}
      >
        {loading? "Adding..." : "Add Subject"}
      </button>}
      <SubjectTable subjectList={subjectList} setSubjectData={setSubjectData} setDialogueType={setDialogueType} setIsOpen={setIsOpen}/>
    </div>
  );
};
