import { gql } from "@apollo/client";

export const GET_ALL_DOCUMENTS = gql`
  query {
    getAllDocuments {
      id
      type
      url
      fileName
      uploaded
      uploadedAt
      user {
        id
        name
        email
        role
      }
    }
  }
`;

export const GET_MY_DOCUMENTS = gql`
  query GetMyDocuments {
    getMyDocuments {
      id
      type
      fileName
      url
      uploaded
      uploadedAt
      fileSize
      contentType
    }
  }
`;

export const UPLOAD_DOCUMENT = gql`
  mutation UploadDocument($input: DocumentInput!) {
    uploadDocument(input: $input) {
      id
      type
      fileName
      uploaded
    }
  }
`;
