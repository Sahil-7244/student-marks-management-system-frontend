export const Input = ({id, title, type, register, errors, validation}:any)=>{
    return (
    <div className="flex gap-2">
          <label className="font-semibold" htmlFor={id}>{title}</label>
          <div>
            <input
              type={type}
              id={id}
              {...register(id, validation)}
              className="px-2 border border-gray-500 rounded"
            />
            {errors?.message && (
              <p className="text-red-500 text-xs">{errors?.message}</p>
            )}
          </div>
        </div>
        );
}