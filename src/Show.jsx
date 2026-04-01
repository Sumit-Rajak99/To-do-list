 import React, { useEffect, useState } from "react";
import axios from "axios";

function Show() {
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // 🔁 Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/users/")
      console.log(res.data);
      
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ✏️ Edit Click
  const handleEditClick = (user) => {
    setEditingId(user.id);
    setEditForm(user);
  };

  // ✏️ Input Change
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // 💾 Update User
  const handleEditSubmit = async (id) => {
    try {
      await axios.put(`http://localhost:8000/users/${id}/`, editForm);
      setEditingId(null);
      fetchUsers(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };

  // ❌ Delete User
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/users/${id}/`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
  <div className="p-8 bg-gray-100 min-h-screen">
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6">
      
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        User Management
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          
          <thead>
            <tr className="bg-gray-200 text-gray-700 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Password</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-50 transition"
              >
                {editingId === user.id ? (
                  <>
                    <td className="p-3">
                      <input
                        name="name"
                        value={editForm.name}
                        onChange={handleEditChange}
                        className="border rounded px-2 py-1 w-full"
                      />
                    </td>

                    <td className="p-3">
                      <input
                        name="email"
                        value={editForm.email}
                        onChange={handleEditChange}
                        className="border rounded px-2 py-1 w-full"
                      />
                    </td>

                    <td className="p-3">
                      <input
                        name="password"
                        value={editForm.password}
                        onChange={handleEditChange}
                        className="border rounded px-2 py-1 w-full"
                      />
                    </td>

                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => handleEditSubmit(user.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="p-3 font-medium text-gray-800">
                      {user.name}
                    </td>

                    <td className="p-3 text-gray-600">
                      {user.email}
                    </td>

                    <td className="p-3 text-gray-500">
                      ••••••••
                    </td>

                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => handleEditClick(user)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(user.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  </div>
);
}

export default Show;