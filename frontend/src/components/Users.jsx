import { useEffect, useState } from "react";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const Users = () => {
  // Replace with backend call
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin");
      return;
    }

    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/v1/user/bulk?filter=${search}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setUsers(res.data.user);
      } catch (err) {
        console.log("USERS ERROR 👉", err.response);
      }
    };

    fetchUsers();
  }, [search]); // 👈 runs when search changes

  return (
    <>
      <div className="font-bold mt-6 text-lg">Users</div>
      <div className="my-2">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-2 py-1 border rounded border-slate-200"
        />
      </div>
      <div>
        {users.map((user) => (
          <User
            key={user._id}
            user={user}
            onSend={() =>
              navigate(
                `/sendmoney?id=${user._id}&name=${encodeURIComponent(
                  `${user.firstName} ${user.lastName}`
                )}`
              )
            }
          />
        ))}
      </div>
    </>
  );
};

function User({ user ,onSend  }) {
  return (
    <div className="flex justify-between">
      <div className="flex">
        <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
          <div className="flex flex-col justify-center h-full text-xl">
            {user.firstName?.[0]?.toUpperCase()}
          </div>
        </div>
        <div className="flex flex-col justify-center h-ful">
          <div>
            {user.firstName} {user.lastName}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center h-ful">
        <Button label={"Send Money"} onClick={onSend} />
      </div>
    </div>
  );
}
