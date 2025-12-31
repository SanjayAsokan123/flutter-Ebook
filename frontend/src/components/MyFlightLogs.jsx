import React from "react";
import { useQuery } from "@apollo/client/react";
import { MY_FLIGHT_LOGS } from "../graphql/flightLogs";
import "./../styles/MyFlightLogs.css";

const MyFlightLogs = () => {
  const { data, loading, error } = useQuery(MY_FLIGHT_LOGS);

  if (loading) return <p className="loading-message">Loading flight logs...</p>;
  if (error) return <p className="error-message">Error: {error.message}</p>;

  if (!data?.myFlightLogs?.length) {
    return <p className="no-data-message">No flight logs found.</p>;
  }

  return (
    <div className="my-flight-logs-container">
      <h2 className="my-flight-logs-header">✈️ My Flight Logs</h2>

      <table className="flight-logs-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Aircraft</th>
            <th>Duration (hrs)</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {data.myFlightLogs.map((log) => (
            <tr key={log.id}>
              <td>{log.date}</td>
              <td>{log.aircraft || "-"}</td>
              <td>{log.duration ?? "-"}</td>
              <td>{log.location || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyFlightLogs;
