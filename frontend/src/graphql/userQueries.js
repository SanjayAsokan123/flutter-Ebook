import { gql } from "@apollo/client";

/* -------- Get All Users -------- */
export const GET_USERS = gql`
  query GetUsers {
    users {
      id
      email
      role
    }
  }
`;

/* -------- Create User -------- */
export const CREATE_USER = gql`
  mutation CreateUser($email: String!) {
    createUser(email: $email) {
      id
      email
      role
    }
  }
`;

/* -------- Register -------- */
export const REGISTER = gql`
  mutation Register($email: String!) {
    register(email: $email) {
      id
      email
      role
    }
  }
`;