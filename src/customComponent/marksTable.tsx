import { dialogTypes } from "../constant/dialogTypes";

export const MarksTable = ({studentData, setMarksData, setDialogueType, setIsOpen}:any) => {
    return <table className="border-collapse w-full">
        <thead>
          <tr>
            <th className="border border-gray-500 px-4 py-2">Subject</th>
            <th className="border border-gray-500 px-4 py-2">Obtained Marks</th>
            <th className="border border-gray-500 px-4 py-2">Total Marks</th>
            <th className="border border-gray-500 px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {studentData?.allMarks.map((mark: any, index: number) => (
            <tr key={index}>
              <td className="border border-gray-500 px-4 py-2">
                {mark.subject.name}
              </td>
              <td className="border border-gray-500 px-4 py-2">
                {mark.obtainedMarks ? mark.obtainedMarks : "Absent"}
              </td>
              <td className="border border-gray-500 px-4 py-2">
                {mark.totalMarks}
              </td>
              <td className="border border-gray-500 px-4 py-2">
                <div className="flex gap-2">
                  <button
                    className="bg-blue-500 hover:bg-blue-700 active:bg-blue-900 text-white text-sm px-1 py-1 rounded"
                    onClick={() => {
                      setIsOpen(true);
                      setMarksData(mark);
                      setDialogueType(dialogTypes.editMarks);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 hover:bg-red-700 active:bg-red-900 text-white text-sm px-1 py-1 rounded"
                    onClick={() => {
                      setIsOpen(true);
                      setMarksData(mark);
                      setDialogueType(dialogTypes.deleteMarks);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>;
}