import { useEffect, useState } from "react";

import {
  getUsers,
  deleteUser,
  updateUserRole,
} from "../../../api/userApi";

type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
};

const UsersList = () => {
  const [users, setUsers] = useState<User[]>([]);

  const loadUsers = async () => {
    const data = (await getUsers()) as User[];

    setUsers(data);
  };

  useEffect(() => {
    let mounted = true;

    const fetchUsers = async () => {
      const data = (await getUsers()) as User[];
      if (mounted) setUsers(data);
    };

    fetchUsers();

    return () => {
      mounted = false;
    };
  }, []);

  const handleDelete = async (
    id: string
  ) => {
    if (
      !window.confirm(
        "Delete this user?"
      )
    )
      return;

    await deleteUser(id);

    loadUsers();
  };

  const handleRoleChange = async (
    id: string,
    role: string
  ) => {
    await updateUserRole(id, role);

    loadUsers();
  };

  return (
    <div className="bg-white rounded-xl border p-6">

      <h1 className="text-xl font-bold mb-6">
        Users
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full">

          <thead>
            <tr className="border-b">
              <th className="text-left py-3">
                Name
              </th>

              <th className="text-left py-3">
                Email
              </th>

              <th className="text-left py-3">
                Role
              </th>

              <th className="text-left py-3">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b"
              >
                <td className="py-3">
                  {user.name}
                </td>

                <td className="py-3">
                  {user.email}
                </td>

                <td className="py-3">
                  <select
                    value={user.role}
                    onChange={(e) =>
                      handleRoleChange(
                        user._id,
                        e.target.value
                      )
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="user">
                      User
                    </option>

                    <option value="admin">
                      Admin
                    </option>
                  </select>
                </td>

                <td className="py-3">
                  <button
                    onClick={() =>
                      handleDelete(user._id)
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default UsersList;