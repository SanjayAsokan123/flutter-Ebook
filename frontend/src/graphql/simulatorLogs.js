import { gql } from "@apollo/client";

/* -------- My Simulator Logs -------- */
export const MY_SIMULATOR_LOGS = gql`
  query MySimulatorLogs($type: String!) {
    mySimulatorLogs(type: $type) {
      id
      userId
      userEmail
      type
      exercises {
        exNo
        exercise
        duration
        startTimeIST
        endTimeIST
        startTimeUTC
        endTimeUTC
        totalHrs
        progHrs
      }
      createdAt
    }
  }
`;

/* -------- Simulator Logs by User -------- */
export const SIMULATOR_LOGS_BY_USER = gql`
  query SimulatorLogsByUser($userId: String!) {
    simulatorLogsByUser(userId: $userId) {
      id
      userId
      userEmail
      type
      exercises {
        exNo
        exercise
        duration
        startTimeIST
        endTimeIST
        startTimeUTC
        endTimeUTC
        totalHrs
        progHrs
      }
      createdAt
    }
  }
`;

/* -------- Save Simulator Log -------- */
export const SAVE_SIMULATOR_LOG = gql`
  mutation SaveSimulatorLog($type: String!, $exercises: [SimulatorExerciseInput!]!) {
    saveSimulatorLog(type: $type, exercises: $exercises) {
      id
      userId
      userEmail
      type
      exercises {
        exNo
        exercise
        duration
        startTimeIST
        endTimeIST
        startTimeUTC
        endTimeUTC
        totalHrs
        progHrs
      }
      createdAt
    }
  }
`;