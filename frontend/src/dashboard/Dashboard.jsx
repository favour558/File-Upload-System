import { useUser } from "../context/UserContext"
import UserForm from "../Users/UserForm"
import UserTable from "../Users/UsersTable"
import FileUpload from "../files/FileUpload";
import FileList from "../files/FileList";

function Dashboard() {

  const { selectedUser, setSelectedUser } = useUser()

  function onEdit(user) {
    setSelectedUser(user)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto space-y-6">

        {/* PAGE TITLE */}
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        {/* USER FORM SECTION */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Create / Edit User
          </h2>

          <UserForm />
        </div>

        {/* USER TABLE SECTION */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Users List
          </h2>

          <UserTable onEdit={onEdit} />
        </div>

        {/* FILE UPLOAD SECTION */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Upload File
          </h2>

          <FileUpload />
        </div>

        {/* FILE LIST SECTION */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Uploaded Files
          </h2>

          <FileList />
        </div>

      </div>

    </div>
  )
}

export default Dashboard