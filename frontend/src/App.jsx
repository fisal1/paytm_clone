import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { Signup } from "./pages/Signup";
import { Signin } from "./pages/SignIn";
import { DashBoard } from "./pages/DashBoard";
import { SendMoney } from "./pages/SendMoney";
 import { Navigate } from "react-router-dom";

function App() {
 
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/signin" />;
}
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin/>} />
        <Route path="/dashboard" element={   
        <PrivateRoute>
        <DashBoard />
        </PrivateRoute>} />
        <Route path="/sendmoney" element={<SendMoney/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
