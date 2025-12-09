import { HashRouter as Router, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Main from "./pages/Main";
import AnnotatedBibliography from "./pages/AnnotatedBibliography";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/bibliography" element={<AnnotatedBibliography />} />
      </Routes>
    </Router>
  )
}

export default App
