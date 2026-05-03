import axios from "axios";
import { useParams } from "react-router-dom";
import { baseUrl, endPoints } from "../config/endpoints";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { MarksComp } from "../customComponent/marksComp";
import { EditDialog } from "../customComponent/commonDialog";

const ManageMarks = () => {
  const [loading, setLoading] = useState(false);
  const [subjectLoading, setSubjectLoading] = useState(false);
  const [studentData, setStudentData] = useState<any>(null);
  const [classNo, setClassNo] = useState<number | null>(null);
  const [subjectList, setSubjectList] = useState<any>([]);
  const [dialogueType, setDialogueType] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [marksData, setMarksData] = useState<any>(null);
  const { studentId } = useParams();
  const fetchStudent = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${baseUrl}${endPoints.singleStudent}/${studentId}`);
      if (res.data.statusCode === 200) {
        setStudentData(res.data.results);
        setClassNo(res.data.results.class);
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  const fetchSubject = async () => {
    setSubjectLoading(true);
    try {
      const res = await axios.get(`${baseUrl}${endPoints.subject}`, {
        params: {
          class: classNo,
        },
      });
      if (res.data.statusCode === 200) {
        setSubjectList(res.data.results);
      }
    } catch (err: any) {
      console.log(err);
    } finally {
      setSubjectLoading(false);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, [studentId]);

  useEffect(() => {
    if (classNo) {
      fetchSubject();
    }
  }, [classNo]);
  return (
    <div className="px-10 py-4 space-y-4">
      <h2 className="text-2xl font-bold">Manage Marks Page</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <MarksComp setStudentData={setStudentData} studentId={studentId} studentData={studentData} subjectList={subjectList} setDialogueType={setDialogueType} setIsOpen={setIsOpen} setMarksData={setMarksData} subjectLoading={subjectLoading}/>
      )}
      <EditDialog
              open={isOpen}
              onClose={() => {
                  setIsOpen(false);
                  setDialogueType("");
                  setMarksData(null);
              }}
              type={dialogueType}
              data={marksData}
              setData={setStudentData}
            />
    </div>
  );
};

export default ManageMarks;
