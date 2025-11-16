import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Activity from "./pages/Activity";
import Assignments from "./pages/Assignments";
import Grades from "./pages/Grades";
import Teams from "./pages/Teams";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>} />
        <Route path="activity" element={<Activity/>} />
        <Route path="assignments" element={<Assignments/>} />
        <Route path="grades" element={<Grades/>} />
        <Route path="teams" element={<Teams/>} />
      </Route>
    </Routes>
  );
}