import { dialogTypes } from "../constant/dialogTypes";
import { DeleteMarksForm, DeleteStudentForm, DeleteSubjectForm, EditMarksForm, EditStudentForm, EditSubjectForm } from "./commonDialogueForms";

export function EditDialog({ open, onClose, type, data, setData }: any) {
  if (!open) return;
  const renderTitle = () => {
    switch (type) {
      case dialogTypes.editStudent:
        return `Edit Student (${data?.firstName} ${data?.lastName})`;
      case dialogTypes.deleteStudent:
        return `Delete Student (${data?.firstName} ${data?.lastName})`;
      case dialogTypes.editSubject:
        return `Edit Subject (${data?.name})`;
      case dialogTypes.deleteSubject:
        return `Delete Subject (${data?.name})`;
      case dialogTypes.editMarks:
        return `Edit Marks (${data?.subject?.name})`;
      case dialogTypes.deleteMarks:
        return `Delete Marks (${data?.subject?.name})`;
      default:
        return "";
    }
  };
  const renderForm = () => {
    switch (type) {
      case dialogTypes.editStudent:
        return <EditStudentForm existingData={data} onClose={onClose} setdata={setData} />;
      case dialogTypes.deleteStudent:
        return (
          <p>{`Are you sure you want to delete Student ${data?.firstName} ${data?.lastName}?`}</p>
        );
        case dialogTypes.editSubject:
        return <EditSubjectForm existingData={data} onClose={onClose} setdata={setData} />;
      case dialogTypes.deleteSubject:
        return <p>{`Are you sure you want to delete Subject ${data?.name}?`}</p>;
        case dialogTypes.editMarks:
        return <EditMarksForm existingData={data} onClose={onClose} setdata={setData} />;
      case dialogTypes.deleteMarks:
        return <p>{`Are you sure you want to delete Marks in ${data?.subject?.name} ${data?.obtainedMarks}/${data?.totalMarks}?`}</p>;
      default:
        return "";
    }
  };

  const renderButtonActions = () => {
    switch (type) {
      case dialogTypes.deleteStudent:
        return <DeleteStudentForm existingData={data} onClose={onClose} setdata={setData} />;
      case dialogTypes.deleteSubject:
        return <DeleteSubjectForm existingData={data} onClose={onClose} setdata={setData} />;
      case dialogTypes.deleteMarks:
        return <DeleteMarksForm existingData={data} onClose={onClose} setdata={setData} />;
      default:
        return "";
    }
  };

  return (
    <div
      className="fixed top-0 left-0 h-screen w-screen flex items-center justify-center bg-black/30 backdrop-blur-xs "
      onClick={() => {
        onClose();
      }}
    >
      <div className="relative min-w-[40%] max-w-[80%] bg-blue-50 p-4 rounded border shadow-2xl space-y-2" onClick={(e)=>e.stopPropagation()}>
        <button
          className="absolute top-0 right-0 h-5 w-5 text-xs flex items-center justify-center rounded bg-red-500 text-white hover:bg-red-700 active:bg-red-900 cursor-pointer"
          onClick={() => {
            onClose();
          }}
        >
          x
        </button>
        <h2 className="text-xl font-bold text-blue-900">{renderTitle()}</h2>
        {renderForm()}
        {(
          type === dialogTypes.deleteStudent ||
          type === dialogTypes.deleteSubject ||
          type === dialogTypes.deleteMarks
        )  && renderButtonActions()}
      </div>
    </div>
  );
}
