// backend-graphql/schemas/Certificate.schema.js
export default `
  enum CertificateType {
    RPC
    COURSE
    OTHER
  }

  type Certificate {
    id: ID!
    user: User!
    type: CertificateType!
    url: String!
    number: String
    holderName: String
    issuedDate: String
    firebaseUrl: String
    isActive: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  input CertificateInput {
    type: CertificateType!
    url: String!
    number: String
    holderName: String
    issuedDate: String
    firebaseUrl: String
  }

  type Query {
    # Certificate Queries
    getMyCertificates: [Certificate!]!
    getCertificateByType(type: CertificateType!): Certificate
    getUserCertificates(userId: ID!): [Certificate!]!
    getAllCertificates: [Certificate!]!
    getActiveCertificates: [Certificate!]!
  }

  type Mutation {
    # Certificate Mutations
    addCertificate(input: CertificateInput!): Certificate!
    updateCertificate(id: ID!, input: CertificateInput!): Certificate!
    deleteCertificate(id: ID!): Boolean!
    deactivateCertificate(id: ID!): Certificate!
    renewCertificate(id: ID!, newExpiry: String!): Certificate!
  }
`;