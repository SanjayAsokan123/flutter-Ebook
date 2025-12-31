export const simulatorTypeDefs = `
  type SimulatorExercise {
    exNo: String
    exercise: String
    duration: String
    startTimeIST: String
    endTimeIST: String
    startTimeUTC: String
    endTimeUTC: String
    totalHrs: String
    progHrs: String
  }

  type SimulatorLog {
    id: ID!
    userId: String!
    userEmail: String!
    type: String!
    exercises: [SimulatorExercise]
    createdAt: String
  }

  extend type Query {
    mySimulatorLogs(type: String!): [SimulatorLog]
    simulatorLogsByUser(userId: String!): [SimulatorLog] # Trainer
  }

  input SimulatorExerciseInput {
    exNo: String
    exercise: String
    duration: String
    startTimeIST: String
    endTimeIST: String
    startTimeUTC: String
    endTimeUTC: String
    totalHrs: String
    progHrs: String
  }

  extend type Mutation {
    saveSimulatorLog(
      type: String!
      exercises: [SimulatorExerciseInput!]!
    ): SimulatorLog
  }
`;
