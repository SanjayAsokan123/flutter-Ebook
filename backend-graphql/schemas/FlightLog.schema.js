export default `
  type FlightLog {
    id: ID!
    userId: String!
    userEmail: String!
    aircraft: String
    duration: Float
    location: String
    date: String
  }

  extend type Query {
    myFlightLogs: [FlightLog]
    flightLogsByUser(userId: String!): [FlightLog]
  }

  extend type Mutation {
    addFlightLog(
      aircraft: String
      duration: Float
      location: String
      date: String!
    ): FlightLog
  }
`;
