import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Registration from "./registration";
import Login from "./login";
import Home from './home'
function MainRoute() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home/>}/>
      </Routes>
    </Router>
  );
}

export default MainRoute;