export const ResultComp = ({ result }: { result: any }) => {
    return <div className="space-y-2">
        <div className="grid grid-cols-2">
          <div className="flex items-center gap-2">
            <label className="font-bold">Name:</label>
            <label>
              {result?.firstName} {result?.lastName}
            </label>
          </div>
          <div className="flex items-center gap-2">
            <label className="font-bold">Roll No:</label>
            <label>{result?.roleNo}</label>
          </div>
          <div className="flex items-center gap-2">
            <label className="font-bold">Age:</label>
            <label>{result?.age}</label>
          </div>
          <div className="flex items-center gap-2">
            <label className="font-bold">Class No:</label>
            <label>{result?.class}</label>
          </div>
        </div>

        <table className="border-collapse w-full">
          <thead>
            <tr>
              <th className="border border-gray-500 px-4 py-2">Subject</th>
              <th className="border border-gray-500 px-4 py-2">
                Obtained Marks
              </th>
              <th className="border border-gray-500 px-4 py-2">Total Marks</th>
              <th className="border border-gray-500 px-4 py-2">Result</th>
            </tr>
          </thead>
          <tbody>
            {result?.allMarks?.length > 0 ? (
              <>
                {result.allMarks.map((mark: any, index: number) => {
                  const isAbsent = mark.obtainedMarks === null;
                  const isFail =
                    (mark.obtainedMarks / mark.totalMarks) * 100 <= 33;
                  return (
                    <tr key={index}>
                      <td className={`border border-gray-500 px-4 py-2`}>
                        {mark.subject.name}
                      </td>
                      <td
                        className={`border border-gray-500 px-4 py-2 ${isAbsent ? "bg-red-200 font-bold text-red-800" : ""}`}
                      >
                        {isAbsent ? "Absent" : mark.obtainedMarks}
                      </td>
                      <td className={`border border-gray-500 px-4 py-2`}>
                        {mark.totalMarks}
                      </td>
                      <td
                        className={`border border-gray-500 px-4 py-2 ${isFail ? "bg-red-200 font-bold text-red-800" : "text-green-800"}`}
                      >
                        {isFail ? "Fail" : "Pass"}
                      </td>
                    </tr>
                  );
                })}
                <tr>
                  <td
                    colSpan={4}
                    className={`border border-gray-500 px-4 py-2 text-center ${result.allMarks.some(
                      (mark: any) =>
                        mark.obtainedMarks === null ||
                        (mark.obtainedMarks / mark.totalMarks) * 100 <= 33,
                    )
                      ? " font-bold text-red-800"
                      : " font-bold text-green-800"}`}
                  >
                    {result.allMarks.some(
                      (mark: any) =>
                        mark.obtainedMarks === null ||
                        (mark.obtainedMarks / mark.totalMarks) * 100 <= 33,
                    )
                      ? `sorry You failed with ${result.percentage}%`
                      : `congratulations You passed with ${result.percentage}%`}
                  </td>
                </tr>
              </>
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="border border-gray-500 px-4 py-2 text-center"
                >
                  No subjects found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>;
}