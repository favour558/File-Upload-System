import { useUser } from "../context/UserContext";

function UserTable({ onEdit }) {

  const { users, loading, error, removeUser } = useUser()

  async function onDelete(id) {
    const verifyDelete = window.confirm(
      'Are you sure you want to delete this user?.'
    );

    if (!verifyDelete) return;

    try {
      await removeUser(id);
      alert('User deleted successfully')
    } catch (error) {
      alert(error.message)
    }
  }

  if (loading) {
    return (
      <p className="text-gray-600">
        Loading...
      </p>
    )
  }

  if (error) {
    return (
      <p className="text-red-600">
        {error}
      </p>
    )
  }

  return (
    <div className="w-full overflow-x-auto">

      <h1 className="text-xl font-semibold text-gray-800 mb-4">
        User table
      </h1>

      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">

        <thead className="bg-gray-100">
          <tr>

            <th className="text-left px-4 py-3 border-b">
              Name
            </th>

            <th className="text-left px-4 py-3 border-b">
              Email
            </th>

            <th className="text-left px-4 py-3 border-b">
              Role
            </th>

            <th className="text-left px-4 py-3 border-b">
              Edit
            </th>

            <th className="text-left px-4 py-3 border-b">
              Actions
            </th>

          </tr>
        </thead>

        <tbody>

          {users.map(user => (
            <tr
              key={user._id}
              className="hover:bg-gray-50 transition"
            >

              <td className="px-4 py-3 border-b">
                {user.name}
              </td>

              <td className="px-4 py-3 border-b">
                {user.email}
              </td>

              <td className="px-4 py-3 border-b">
                {user.role}
              </td>

              <td className="px-4 py-3 border-b">

                <button
                  onClick={() => onEdit(user)}
                  className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                >
                  Edit
                </button>

              </td>

              <td className="px-4 py-3 border-b">

                <button
                  onClick={() => onDelete(user._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default UserTable