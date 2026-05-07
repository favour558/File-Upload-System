import { useForm } from "react-hook-form";
import { z } from 'zod'
import { zodResolver } from "@hookform/resolvers/zod";
import { useFile } from "../context/FileContext";

function FileUpload() {

  const { loading, createFile } = useFile()

  const schema = z.object({
    file: z.any().refine(
      (files) => files?.length === 1,
      'File must be selected'
    )
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(schema)
  });

  async function onSubmit(data) {
    const selectedFile = data.file[0];
    await createFile(selectedFile);
    reset()
  }

  return (
    <div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col md:flex-row items-start md:items-end gap-4"
      >

        {/* FILE INPUT */}
        <div className="flex flex-col w-full md:w-auto">

          <label className="text-sm font-medium text-gray-700">
            File
          </label>

          <input
            type="file"
            {...register('file')}
            className="mt-1 block w-full text-sm text-gray-700
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-lg file:border-0
                       file:text-sm file:font-medium
                       file:bg-blue-50 file:text-blue-700
                       hover:file:bg-blue-100"
          />

          {errors.file && (
            <p className="text-red-500 text-sm mt-1">
              {errors.file.message}
            </p>
          )}

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Upload File'}
        </button>

      </form>

    </div>
  )
}

export default FileUpload