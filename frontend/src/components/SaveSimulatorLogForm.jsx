import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { SAVE_SIMULATOR_LOG } from "../graphql/simulatorLogs";
import "./../styles/SaveSimulatorLogForm.css";

const SaveSimulatorLogForm = () => {
  const [type, setType] = useState("FNPT-II");
  const [exercises, setExercises] = useState([
    {
      exNo: "",
      exercise: "",
      duration: "",
      startTimeIST: "",
      endTimeIST: "",
      startTimeUTC: "",
      endTimeUTC: "",
      totalHrs: "",
      progHrs: "",
    },
  ]);

  const [saveSimulatorLog, { loading, error }] = useMutation(SAVE_SIMULATOR_LOG);

  const handleExerciseChange = (index, field, value) => {
    const newExercises = [...exercises];
    newExercises[index][field] = value;
    setExercises(newExercises);
  };

  const addExercise = () => {
    setExercises([
      ...exercises,
      {
        exNo: "",
        exercise: "",
        duration: "",
        startTimeIST: "",
        endTimeIST: "",
        startTimeUTC: "",
        endTimeUTC: "",
        totalHrs: "",
        progHrs: "",
      },
    ]);
  };

  const removeExercise = (index) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveSimulatorLog({ variables: { type, exercises } });
      alert("Simulator log saved successfully!");
      setExercises([
        {
          exNo: "",
          exercise: "",
          duration: "",
          startTimeIST: "",
          endTimeIST: "",
          startTimeUTC: "",
          endTimeUTC: "",
          totalHrs: "",
          progHrs: "",
        },
      ]);
    } catch (err) {
      alert("Error saving log: " + err.message);
    }
  };

  return (
    <div className="save-simulator-log-container">
      <h2 className="save-simulator-log-header">💾 Save Simulator Log</h2>

      <form onSubmit={handleSubmit} className="save-simulator-log-form">
        <div className="type-selector">
          <label>Type: </label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="FNPT-II">FNPT-II</option>
            <option value="FBS">FBS</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <h3 className="exercises-header">Exercises</h3>
        {exercises.map((ex, index) => (
          <div key={index} className="exercise-card">
            <h4 className="exercise-header">Exercise {index + 1}</h4>
            <div className="exercise-grid">
              <input
                type="text"
                placeholder="Ex No"
                value={ex.exNo}
                onChange={(e) => handleExerciseChange(index, "exNo", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="Exercise"
                value={ex.exercise}
                onChange={(e) => handleExerciseChange(index, "exercise", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="Duration"
                value={ex.duration}
                onChange={(e) => handleExerciseChange(index, "duration", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="Start IST"
                value={ex.startTimeIST}
                onChange={(e) => handleExerciseChange(index, "startTimeIST", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="End IST"
                value={ex.endTimeIST}
                onChange={(e) => handleExerciseChange(index, "endTimeIST", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="Start UTC"
                value={ex.startTimeUTC}
                onChange={(e) => handleExerciseChange(index, "startTimeUTC", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="End UTC"
                value={ex.endTimeUTC}
                onChange={(e) => handleExerciseChange(index, "endTimeUTC", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="Total Hrs"
                value={ex.totalHrs}
                onChange={(e) => handleExerciseChange(index, "totalHrs", e.target.value)}
                className="exercise-input"
              />
              <input
                type="text"
                placeholder="Prog Hrs"
                value={ex.progHrs}
                onChange={(e) => handleExerciseChange(index, "progHrs", e.target.value)}
                className="exercise-input"
              />
            </div>
            <button type="button" onClick={() => removeExercise(index)} className="remove-exercise-button">
              Remove Exercise
            </button>
          </div>
        ))}
        <div>
          <button type="button" onClick={addExercise} className="add-exercise-button">
            Add Exercise
          </button>
          <button type="submit" disabled={loading} className="save-button">
            {loading ? "Saving..." : "Save Log"}
          </button>
        </div>
        {error && <p className="error-message">Error: {error.message}</p>}
      </form>
    </div>
  );
};

export default SaveSimulatorLogForm;