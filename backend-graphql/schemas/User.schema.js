// backend-graphql/schemas/User.schema.js
export default `
  enum UserRole {
    STUDENT
    TRAINER
  }

  enum Specialization {
    AERIAL_PHOTOGRAPHY
    SPRAYING
    SURVEYING
  }

  type User {
    id: ID!
    name: String!
    email: String!
    phone: String
    role: UserRole!
    specialization: Specialization
    photoURL: String
    documents: [Document!]
    certificates: [Certificate!]
    isDatabaseOwner: Boolean!
    isAdmin: Boolean!
    fcmToken: String
    firebaseUID: String
    lastUpdated: String!
    createdAt: String!
  }

  input UserInput {
    name: String!
    email: String!
    phone: String
    role: UserRole!
    specialization: Specialization
    photoURL: String
    firebaseUID: String
  }

  input UpdateProfileInput {
    name: String
    phone: String
    specialization: Specialization
    photoURL: String
    fcmToken: String
  }

  type Query {
    # User Queries
    myProfile: User!
    getUser(id: ID!): User
    getUserByEmail(email: String!): User
    getAllUsers: [User!]!
    getUsersByRole(role: UserRole!): [User!]!
  }

  type Mutation {
    # User Mutations
    registerUser(input: UserInput!): User!
    updateProfile(input: UpdateProfileInput!): User!
    updateSpecialization(specialization: Specialization!): User!
    updateProfilePhoto(photoURL: String!): User!
    updateFCMToken(token: String!): User!
    syncWithFirebase: User!
    deleteUser(id: ID!): Boolean!
  }
`;