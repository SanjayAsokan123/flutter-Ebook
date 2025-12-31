import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { SIMULATOR_LOGS_BY_USER } from "../graphql/simulatorLogs";
import "./../styles/SimulatorLogsByUser.css";

const SimulatorLogsByUser = () => {
  const { userId } = useParams();

  const { data, loading, error } = useQuery(SIMULATOR_LOGS_BY_USER, {
    variables: { userId },
  });

  if (loading) return <p className="loading-message">Loading logs...</p>;
  if (error) return <p className="error-message">Error: {error.message}</p>;

  if (!data?.simulatorLogsByUser?.length) {
    return <p className="no-data-message">No simulator logs found for this user.</p>;
  }

  return (
    <div className="simulator-logs-by-user-container">
      <h2 className="simulator-logs-by-user-header">🖥️ Student Simulator Logs</h2>

      {data.simulatorLogsByUser.map((log) => (
        <div key={log.id} className="simulator-log-card">
          <h3 className="simulator-log-header">{log.type} - {log.createdAt}</h3>
          <p className="simulator-log-user">User: {log.userEmail}</p>
          <table className="exercises-table">
            <thead>
              <tr>
                <th>Ex No</th>
                <th>Exercise</th>
                <th>Duration</th>
                <th>Start IST</th>
                <th>End IST</th>
                <th>Total Hrs</th>
                <th>Prog Hrs</th>
              </tr>
            </thead>
            <tbody>
              {log.exercises.map((ex, idx) => (
                <tr key={idx}>
                  <td>{ex.exNo || "-"}</td>
                  <td>{ex.exercise || "-"}</td>
                  <td>{ex.duration || "-"}</td>
                  <td>{ex.startTimeIST || "-"}</td>
                  <td>{ex.endTimeIST || "-"}</td>
                  <td>{ex.totalHrs || "-"}</td>
                  <td>{ex.progHrs || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default SimulatorLogsByUser;