// backend-graphql/schemas/Document.schema.js
export default `
  enum DocumentType {
    MARK_SHEET
    E_AADHAR
    ID_PROOF
    PASSPORT_PHOTO
    MEDICAL_CERTIFICATE
  }

  type Document {
    id: ID!
    user: User!
    type: DocumentType!
    url: String!
    fileName: String!
    uploaded: Boolean!
    uploadedAt: String!
    fileSize: Int!
    contentType: String!
    firebasePath: String
  }

  input DocumentInput {
    type: DocumentType!
    url: String!
    fileName: String!
    fileSize: Int!
    contentType: String!
    firebasePath: String
  }

  type Query {
    # Document Queries
    getMyDocuments: [Document!]!
    getDocumentByType(type: DocumentType!): Document
    getUserDocuments(userId: ID!): [Document!]!
    getAllDocuments: [Document!]!
  }

  type Mutation {
    # Document Mutations
    uploadDocument(input: DocumentInput!): Document!
    updateDocument(id: ID!, input: DocumentInput!): Document!
    deleteDocument(id: ID!): Boolean!
    verifyDocument(id: ID!): Document!
  }
`;