import { useFile } from "../context/FileContext"

function FileList() {

  const { removeFile, files, loading } = useFile()

  async function onDelete(id) {
    await removeFile(id)
  }

  if (loading) {
    return (
      <p className="text-gray-600">
        Loading files...
      </p>
    )
  }

  if (!files || files.length === 0) {
    return (
      <p className="text-gray-500">
        No files selected yet
      </p>
    )
  }

  return (
    <div className="space-y-3">

      {files.map((file) => (
        <div
          key={file._id}
          className="flex items-center justify-between bg-gray-50 border rounded-xl px-4 py-3 hover:shadow-sm transition"
        >

          <p className="text-gray-800 font-medium">
            {file.filename}
          </p>

          <button
            onClick={() => onDelete(file._id)}
            className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition"
          >
            Delete file
          </button>

        </div>
      ))}

    </div>
  )
}

export default FileList