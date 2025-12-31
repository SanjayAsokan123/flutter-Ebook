import React from "react";
import { useQuery } from "@apollo/client/react";
import { GET_USERS } from "../graphql/userQueries";
import "./../styles/UsersList.css";

const UsersList = () => {
  const { data, loading, error } = useQuery(GET_USERS);

  if (loading) return <p className="loading-message">Loading users...</p>;
  if (error) return <p className="error-message">Error: {error.message}</p>;

  if (!data?.users?.length) {
    return <p className="no-data-message">No users found.</p>;
  }

  return (
    <div className="users-list-container">
      <h2 className="users-list-header">👥 Users List</h2>

      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {data.users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersList;