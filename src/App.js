// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import "./index.css";
// import Login from './components/Login';
// import ForgotPassword from "./components/ForgotPassword";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { AlertProvider } from "./contexts/AlertContext";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import "./i18n";

function App() {
  return (
    // <div className="min-h-screen">
    //   <Router>
    //   <Routes>
    //     <Route path="/" element={<Login />} />
    //     <Route path="/forgot-password" element={<ForgotPassword />} />
    //   </Routes>
    // </Router>
    // </div>
    <Provider store={store}>
      <BrowserRouter>
        <AlertProvider>
          <AppRoutes />
        </AlertProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
