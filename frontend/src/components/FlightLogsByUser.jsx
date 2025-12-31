import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { FLIGHT_LOGS_BY_USER } from "../graphql/flightLogs";
import "./../styles/FlightLogsByUser.css";

const FlightLogsByUser = () => {
  const { userId } = useParams();

  const { data, loading, error } = useQuery(FLIGHT_LOGS_BY_USER, {
    variables: { userId },
  });

  if (loading) return <p className="loading-message">Loading logs...</p>;
  if (error) return <p className="error-message">Error: {error.message}</p>;

  if (!data?.flightLogsByUser?.length) {
    return <p className="no-data-message">No logs found.</p>;
  }

  return (
    <div className="flight-logs-by-user-container">
      <h2 className="flight-logs-by-user-header">📘 Student Flight Logs</h2>

      {data.flightLogsByUser.map((log) => (
        <div key={log.id} className="flight-log-card">
          <strong className="flight-log-strong">{log.aircraft}</strong> — {log.duration} hrs
          <br className="flight-log-br" />
          📍 {log.location} | 📅 {log.date}
          <br className="flight-log-br" />
          👤 <span className="flight-log-user">{log.userEmail}</span>
        </div>
      ))}
    </div>
  );
};

export default FlightLogsByUser;
