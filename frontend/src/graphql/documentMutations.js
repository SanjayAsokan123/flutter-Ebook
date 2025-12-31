import { gql } from "@apollo/client";

export const VERIFY_DOCUMENT = gql`
  mutation VerifyDocument($id: ID!) {
    verifyDocument(id: $id) {
      id
      uploaded
    }
  }
`;

export const DELETE_DOCUMENT = gql`
  mutation DeleteDocument($id: ID!) {
    deleteDocument(id: $id)
  }
`;
