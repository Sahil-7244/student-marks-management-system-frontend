import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ResultComp } from "../customComponent/resultComp";
import { toast } from "sonner";
import { baseUrl, endPoints } from "../config/endpoints";
import { Input } from "../customComponent/input";

const Result = () => {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      rollNo: null,
      class: null,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${baseUrl}${endPoints.result}`,
        {
          params: data,
        },
      );
      if (res.data.statusCode === 200) {
        setResult(res.data.results);
      }
    } catch (err:any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-10 py-4 space-y-4">
      <h2 className="text-2xl font-bold">Result Page</h2>
      <form
        className="flex items-start gap-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          id="rollNo"
          title="Roll No:"
          type="number"
          register={register}
          errors={errors.rollNo}
          validation={{ required: "RollNo is required" }}
        />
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
     { result && <ResultComp result={result} />}
    </div>
  );
};

export default Result;
