import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUser } from "../context/UserContext";

function UserForm() {

  const [loading, setLoading] = useState(false);

  const {
    selectedUser,
    setSelectedUser,
    createUser,
    editUser,
    fetchUsers
  } = useUser();

  const schema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters'),
    email: z.string().email('Email must be provided'),
    role: z.string().nonempty('Role must be seleted')
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(schema)
  });

  async function onSubmit(userData) {
    setLoading(true);

    try {
      if (selectedUser) {
        await editUser(selectedUser._id, userData);
        alert('User updated successfully')
        fetchUsers()
      } else {
        await createUser(userData);
        alert('User created successfully');
      }

      setSelectedUser(null)
      fetchUsers()
    } catch (err) {
      alert(err.message)

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (selectedUser) {
      reset({
        name: selectedUser.name,
        email: selectedUser.email,
        role: selectedUser.role
      })
    } else {
      reset({
        name: '',
        email: '',
        role: ''
      })
    }
  }, [selectedUser]);

  return (
    <div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >

        {/* NAME */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700">
            Name
          </label>

          <input
            type="text"
            {...register('name')}
            placeholder="Enter fullname"
            className="mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.name && (
            <p className="text-red-500 text-sm mt-1">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* EMAIL */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700">
            Email
          </label>

          <input
            type="email"
            {...register('email')}
            placeholder="Enter valid email"
            className="mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* ROLE */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700">
            Role
          </label>

          <select
            {...register('role')}
            className="mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select user</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
            <option value="officer">Officer</option>
          </select>

          {errors.role && (
            <p className="text-red-500 text-sm mt-1">
              {errors.role.message}
            </p>
          )}
        </div>

        {/* BUTTON */}
        <div className="md:col-span-3">
          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
          >
            {selectedUser
              ? 'Updating user...'
              : 'Creating user...'}
          </button>
        </div>

      </form>

    </div>
  )
}

export default UserForm