import { useState } from "react";
import { useForm } from "react-hook-form";
import { baseUrl, endPoints } from "../config/endpoints";
import axios from "axios";
import { toast } from "sonner";
import { StudentListComp } from "../customComponent/studentListComp";
import { Input } from "../customComponent/input";
import { EditDialog } from "../customComponent/commonDialog";

const StudentList = () => {
  const [loading, setLoading] = useState(false);
  const [studentList, setStudentList] = useState<any>(null);
  const [studentdata, setStudentData] = useState<any>(null);
  const [dialogueType, setDialogueType] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      class: null,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await axios.get(`${baseUrl}${endPoints.student}`, {
        params: data,
      });
      if (res.data.statusCode === 200) {
        setStudentList(res.data.results);
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="px-10 py-4 space-y-4">
      <h2 className="text-2xl font-bold">Student List Page</h2>
      <form
        className="flex items-start gap-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          id="class"
          title="Class No:"
          type="number"
          register={register}
          errors={errors.class}
          validation={{ required: "ClassNo is required" }}
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        >
          {loading ? "Loading..." : "Get Result"}
        </button>
      </form>
      {studentList !== null && <StudentListComp studentList={studentList} setStudentData={setStudentData} setDialogueType={setDialogueType} setIsOpen={setIsOpen}/>}

      <EditDialog
        open={isOpen}
        onClose={() => {
            setIsOpen(false);
            setDialogueType("");
            setStudentData(null);
        }}
        type={dialogueType}
        data={studentdata}
        setData={setStudentList}
      />
    </div>
  );
};

export default StudentList;
