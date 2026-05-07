// src/context/UserContext.jsx

import { createContext, useContext, useState, useEffect } from "react";
import {
  getAllUsers,
  createUsers,
  updateUser,
  deleteUsers
} from "../service/api";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  // FETCH USERS
  async function fetchUsers() {
    setLoading(true);
    setError(null);

    try {
      const data = await getAllUsers();
      setUsers(Array.isArray(data.users)? data.users: []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // CREATE USER
  async function createUser(userData) {
    await createUsers(userData);
    fetchUsers();
  }

  // UPDATE USER
  async function editUser(id, userData) {
    await updateUser(id, userData);
    fetchUsers();
  }

  // DELETE USER
  async function removeUser(id) {
    await deleteUsers(id);
    fetchUsers();
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <UserContext.Provider
      value={{
        users,
        loading,
        error,
        selectedUser,
        setSelectedUser,
        fetchUsers,
        createUser,
        editUser,
        removeUser
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}