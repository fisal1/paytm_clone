import { AppBar } from "../components/AppBar";
import { Balance } from "../components/Balance";
import { Users } from "../components/Users";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export const DashBoard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin");
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const [profileRes, balanceRes] = await Promise.all([
          axios.get("http://localhost:3000/api/v1/user/profile", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:3000/api/v1/account/balance", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setUser(profileRes.data.user);
        setBalance(balanceRes.data.balance);
        setLoading(false);
      } catch (err) {
        console.log("DASHBOARD ERROR 👉", err.response);
        localStorage.removeItem("token");
        navigate("/signin");
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <AppBar user={user}></AppBar>
      <Balance balance={balance}></Balance>
      <Users></Users>
    </div>
  );
};
