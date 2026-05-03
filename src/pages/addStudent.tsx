import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { baseUrl, endPoints } from "../config/endpoints";
import { Input } from "../customComponent/input";

const AddStudent = () => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: null,
      lastName: null,
      classNo: null,
      age: null,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await axios.post(`${baseUrl}${endPoints.student}`, {
        ...data,
        classNo: Number(data.classNo),
        age: Number(data.age),
      });
      if (res.data.statusCode === 200) {
        toast.success(res.data.message || "Student added successfully");
        reset();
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
      <h2 className="text-2xl font-bold">Add Student Page</h2>
      <form className="space-y-2" onSubmit={handleSubmit(onSubmit)}>
        <Input
          id="firstName"
          title="First Name: "
          type="text"
          register={register}
          errors={errors.firstName}
          validation={{ required: "First Name is required" }}
        />
        <Input
          id="lastName"
          title="Last Name: "
          type="text"
          register={register}
          errors={errors.lastName}
          validation={{ required: "Last Name is required" }}
        />
        <Input
          id="classNo"
          title="Class No: "
          type="number"
          register={register}
          errors={errors.classNo}
          validation={{ required: "Class No is required" }}
        />
        <Input
          id="age"
          title="Age: "
          type="number"
          register={register}
          errors={errors.age}
          validation={{ required: "Age is required" }}
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        >
          {loading ? "Loading..." : "Add Student"}
        </button>
      </form>
    </div>
  );
};

export default AddStudent;
