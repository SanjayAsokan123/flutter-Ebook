import React, { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { MY_SIMULATOR_LOGS } from "../graphql/simulatorLogs";
import "./../styles/MySimulatorLogs.css";

const MySimulatorLogs = () => {
  const [type, setType] = useState("FNPT-II");
  const { data, loading, error, refetch } = useQuery(MY_SIMULATOR_LOGS, {
    variables: { type },
  });

  const handleTypeChange = (newType) => {
    setType(newType);
    refetch({ type: newType });
  };

  if (loading) return <p className="loading-message">Loading simulator logs...</p>;
  if (error) return <p className="error-message">Error: {error.message}</p>;

  if (!data?.mySimulatorLogs?.length) {
    return <p className="no-data-message">No simulator logs found for type {type}.</p>;
  }

  return (
    <div className="my-simulator-logs-container">
      <h2 className="my-simulator-logs-header">🖥️ My Simulator Logs</h2>

      <div className="type-selector">
        <label>Select Type: </label>
        <select value={type} onChange={(e) => handleTypeChange(e.target.value)}>
          <option value="FNPT-II">FNPT-II</option>
          <option value="FBS">FBS</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {data.mySimulatorLogs.map((log) => (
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

export default MySimulatorLogs;