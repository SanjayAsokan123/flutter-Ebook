import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { CREATE_USER, GET_USERS } from "../graphql/userQueries";
import "./../styles/CreateUser.css";

const CreateUser = () => {
  const [email, setEmail] = useState("");
  const [createUser, { loading, error }] = useMutation(CREATE_USER, {
    refetchQueries: [{ query: GET_USERS }],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createUser({ variables: { email } });
      setEmail("");
      alert("User created successfully!");
    } catch (err) {
      alert("Error creating user: " + err.message);
    }
  };

  return (
    <div className="create-user-container">
      <h2 className="create-user-header">➕ Create User</h2>

      <form onSubmit={handleSubmit} className="create-user-form">
        <div className="form-group">
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading} className="submit-button">
          {loading ? "Creating..." : "Create User"}
        </button>
        {error && <p className="error-message">Error: {error.message}</p>}
      </form>
    </div>
  );
};

export default CreateUser;