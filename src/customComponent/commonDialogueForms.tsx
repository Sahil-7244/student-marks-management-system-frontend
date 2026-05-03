import { useState } from "react";
import { Input } from "./input";
import { useForm } from "react-hook-form";
import axios from "axios";
import { baseUrl, endPoints } from "../config/endpoints";
import { toast } from "sonner";

export const EditStudentForm = ({ existingData, onClose, setdata }: any) => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: existingData.firstName,
      lastName: existingData.lastName,
      age: existingData.age,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await axios.put(
        `${baseUrl}${endPoints.student}/${existingData?.id}`,
        {
          ...data,
          age: Number(data.age),
        },
      );
      if (res.data.statusCode === 200) {
        toast.success(res.data.message || "Student updated successfully");
        reset();
        setdata((prev: any) =>
          prev.map((item: any) => {
            if (item.id === existingData.id) {
              return res.data.results;
            }
            return item;
          }),
        );
        onClose();
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <form className="space-y-2" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex items-center">
        <label className="font-bold">Class No :</label>
        <p>{existingData.class}</p>
      </div>
      <div className="flex items-center">
        <label className="font-bold">Roll No :</label>
        <p>{existingData.roleNo}</p>
      </div>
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
        {loading ? "Loading..." : "Update Student"}
      </button>
    </form>
  );
};

export const EditSubjectForm = ({ existingData, onClose, setdata }: any) => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: existingData.name,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await axios.put(
        `${baseUrl}${endPoints.subject}/${existingData?.id}`,
        {
          name: data.name,
        },
      );
      if (res.data.statusCode === 200) {
        toast.success(res.data.message || "Subject updated successfully");
        reset();
        setdata((prev: any) =>
          prev.map((item: any) => {
            if (item.id === existingData.id) {
              return res.data.results;
            }
            return item;
          }),
        );
        onClose();
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <form className="space-y-2" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex items-center">
        <label className="font-bold">Class No :</label>
        <p>{existingData.class}</p>
      </div>
      <Input
        id="name"
        title="Subject Name: "
        type="text"
        register={register}
        errors={errors.name}
        validation={{ required: "Subject Name is required" }}
      />
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
      >
        {loading ? "Loading..." : "Update Subject"}
      </button>
    </form>
  );
};

export const EditMarksForm = ({ existingData, onClose, setdata }: any) => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      obtainedMarks: existingData.obtainedMarks,
      totalMarks: existingData.totalMarks,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await axios.put(
        `${baseUrl}${endPoints.marks}/${existingData?.id}`,
        {
          obtainedMarks: data.obtainedMarks ? Number(data.obtainedMarks) : null,
          totalMarks: Number(data.totalMarks),
        },
      );
      if (res.data.statusCode === 200) {
        toast.success(res.data.message || "Marks updated successfully");
        reset();
        setdata((prev: any) => {
          return {
            ...prev,
            allMarks: prev.allMarks.map((item: any) => {
              if (item.id === existingData.id) {
                return res.data.results;
              } else {
                return item;
              }
            }),
          };
        });
        onClose();
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <form className="space-y-2" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex items-center">
        <label className="font-bold">{existingData?.subject?.name}</label>
      </div>
      <Input
        id="obtainedMarks"
        title="Obtained Marks: "
        type="text"
        register={register}
        errors={errors.obtainedMarks}
      />
      <Input
        id="totalMarks"
        title="Total Marks: "
        type="text"
        register={register}
        errors={errors.totalMarks}
        validation={{ required: "Total Marks is required" }}
      />
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
      >
        {loading ? "Loading..." : "Update Marks"}
      </button>
    </form>
  );
};

export const DeleteStudentForm = ({ existingData, onClose, setdata }: any) => {
  const [loading, setLoading] = useState(false);

  const handleDeleteStudent = async () => {
    setLoading(true);
    try {
      const res = await axios.delete(
        `${baseUrl}${endPoints.student}/${existingData?.id}`,
      );
      if (res.data.statusCode === 200) {
        toast.success(res.data.message || "Student deleted successfully");
        setdata((prev: any) =>
          prev.filter((item: any) => item.id !== existingData.id),
        );
        onClose();
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex gap-2">
      <button
        className="w-full px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={handleDeleteStudent}
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
      <button
        className="w-full px-4 py-1 bg-red-700 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={() => onClose()}
      >
        Cancel
      </button>
    </div>
  );
};

export const DeleteSubjectForm = ({ existingData, onClose, setdata }: any) => {
  const [loading, setLoading] = useState(false);

  const handleDeleteSubject = async () => {
    setLoading(true);
    try {
      const res = await axios.delete(
        `${baseUrl}${endPoints.subject}/${existingData?.id}`,
      );
      if (res.data.statusCode === 200) {
        toast.success(res.data.message || "Subject deleted successfully");
        setdata((prev: any) =>
          prev.filter((item: any) => item.id !== existingData.id),
        );
        onClose();
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex gap-2">
      <button
        className="w-full px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={handleDeleteSubject}
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
      <button
        className="w-full px-4 py-1 bg-red-700 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={() => onClose()}
      >
        Cancel
      </button>
    </div>
  );
};


export const DeleteMarksForm = ({ existingData, onClose, setdata }: any) => {
  const [loading, setLoading] = useState(false);

  const handleDeleteMarks = async () => {
    setLoading(true);
    try {
      const res = await axios.delete(
        `${baseUrl}${endPoints.marks}/${existingData?.id}`,
      );
      if (res.data.statusCode === 200) {
        toast.success(res?.data?.message || "Marks deleted successfully");
        setdata((prev: any) => {
          return {
            ...prev,
            allMarks: prev.allMarks.filter((item: any) => item.id !== existingData.id),
          };
        });
        onClose();
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex gap-2">
      <button
        className="w-full px-4 py-1 bg-blue-900 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={handleDeleteMarks}
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
      <button
        className="w-full px-4 py-1 bg-red-700 rounded font-semibold text-white hover:scale-105 active:scale-95 transition duration-300"
        onClick={() => onClose()}
      >
        Cancel
      </button>
    </div>
  );
};
