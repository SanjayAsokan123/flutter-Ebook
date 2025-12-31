import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


import MyFlightLogs from "./components/MyFlightLogs";
import FlightLogsByUser from "./components/FlightLogsByUser";
import MySimulatorLogs from "./components/MySimulatorLogs";
import SimulatorLogsByUser from "./components/SimulatorLogsByUser";
import UsersList from "./components/UsersList";
import CreateUser from "./components/CreateUser";
import SaveSimulatorLogForm from "./components/SaveSimulatorLogForm";
import NewsFeed from "./components/NewsFeed";
import AddNewsFeed from "./components/AddNewsFeed";
import DocumentList from "./components/DocumentList";
import UserDocument from "./components/UserDocument";
import Login from "./components/Login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>


        {/* Student */}
        <Route path="/flight-logs" element={<MyFlightLogs />} />
        <Route path="/simulator-logs" element={<MySimulatorLogs />} />

        {/* Trainer / Admin */}
        <Route path="/flight-logs/:userId" element={<FlightLogsByUser />} />
        <Route path="/simulator-logs/:userId" element={<SimulatorLogsByUser />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/create-user" element={<CreateUser />} />
        <Route path="/save-simulator-log" element={<SaveSimulatorLogForm />} />
        <Route path="/news-feed" element={<NewsFeed />} />
        <Route path="/add-news-feed" element={<AddNewsFeed />} />
        <Route path="/documents" element={<DocumentList />} />
        <Route path="/user-documents" element={<UserDocument />} />
        <Route path="/login" element={<Login />} />

        {/* Fallback */}
      </Routes>
    </BrowserRouter>
  );
}
