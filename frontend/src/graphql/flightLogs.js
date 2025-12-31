import { gql } from "@apollo/client";

/* -------- Student: My Flight Logs -------- */
export const MY_FLIGHT_LOGS = gql`
  query MyFlightLogs {
    myFlightLogs {
      id
      aircraft
      duration
      location
      date
    }
  }
`;

/* -------- Trainer/Admin: Logs by User -------- */
export const FLIGHT_LOGS_BY_USER = gql`
  query FlightLogsByUser($userId: String!) {
    flightLogsByUser(userId: $userId) {
      id
      aircraft
      duration
      location
      date
      userEmail
    }
  }
`;
