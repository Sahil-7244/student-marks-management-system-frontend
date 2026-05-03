import { useState } from "react";
import { Input } from "../customComponent/input";
import { useForm } from "react-hook-form";
import axios from "axios";
import { baseUrl, endPoints } from "../config/endpoints";
import { toast } from "sonner";
import { SubjectComp } from "../customComponent/subjectComp";
import { EditDialog } from "../customComponent/commonDialog";

const ManageSubject = () => {
  const [loading, setLoading] = useState(false);
  const [subjectList, setSubjectList] = useState<any>(null);
  const [classNo,setClassNo] = useState<number|null>(null);
  const [subjectdata, setSubjectData] = useState<any>(null);
  const [dialogueType, setDialogueType] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      classNo: null,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await axios.get(`${baseUrl}${endPoints.subject}`, {
        params: {
          class: Number(data.classNo),
        },
      });
      if (res.data.statusCode === 200) {
        setSubjectList(res.data.results);
        setClassNo(Number(data.classNo));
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
      <h2 className="text-2xl font-bold">Add Subject Page</h2>
      <form
        className="flex items-start gap-2 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          id="classNo"
          title="Class No: "
          type="number"
          register={register}
          errors={errors.classNo}
          validation={{ required: "Class No is required" }}
        />
        <button
          type="submit"
          disabled={loading}
          className="text-xs px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        >
          {loading ? "Loading..." : "Get Subjects"}
        </button>
      </form>
      {subjectList && <SubjectComp subjectList={subjectList} setSubjectList={setSubjectList} classNo={classNo} setSubjectData={setSubjectData} setIsOpen={setIsOpen} setDialogueType={setDialogueType}/>}
      <EditDialog
              open={isOpen}
              onClose={() => {
                  setIsOpen(false);
                  setDialogueType("");
                  setSubjectData(null);
              }}
              type={dialogueType}
              data={subjectdata}
              setData={setSubjectList}
            />
    </div>
  );
};

export default ManageSubject;
