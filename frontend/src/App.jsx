import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/routes";
import "swiper/css";
import "swiper/css/bundle";

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
