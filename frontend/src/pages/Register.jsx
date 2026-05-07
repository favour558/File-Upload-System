import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form";
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerUsers } from "../service/api";

function Register() {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);

  const userSchema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters'),
    email: z.string().email('Email is required; Enter valid email'),
    password: z.string().min(6, 'Password lenght should be at least 6')
  });

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(userSchema)
  });

  const navigate = useNavigate()

  async function onSubmit(data) {
    setError(null);
    setLoading(true);
    setMessage('');

    try {
      const res = await registerUsers(data);

      if (!res.success) {
        setMessage('Failed to register user..')
      } else {
        setMessage('Register successful..')

        setTimeout(() => {
          reset();
          navigate('/login')
        }, 2000)
      }

    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-4"
      >

        <h1 className="text-2xl font-bold text-center text-gray-800">
          Register
        </h1>

        {message && (
          <p className="text-green-600 text-sm text-center">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 text-sm text-center">
            {error}
          </p>
        )}

        {/* NAME */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Name
          </label>

          <input
            type="text"
            {...register('name')}
            placeholder="Enter fullName"
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.name && (
            <p className="text-red-500 text-sm mt-1">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* EMAIL */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>

          <input
            type="Email"
            {...register('email')}
            placeholder="Enter valid email"
            className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>

          <div className="flex mt-1">
            <input
              type={visible ? 'text' : 'password'}
              {...register('password')}
              placeholder="Enter password"
              className="flex-1 px-3 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() => setVisible(!visible)}
              className="px-4 bg-gray-200 border border-l-0 rounded-r-lg hover:bg-gray-300"
            >
              {visible ? 'Hide' : 'Show'}
            </button>
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="text-center text-sm">
          Already have an account?{" "}
          <Link
            to={'/login'}
            className="text-blue-600 font-medium hover:underline"
          >
            Login
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

      </form>

    </div>
  )
}

export default Register