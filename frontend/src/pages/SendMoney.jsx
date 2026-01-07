import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

export const SendMoney = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const receiverId = searchParams.get("id");
  const [amount, setAmount] = useState("");
  const receiverNameParam = searchParams.get("name");
  const receiverName = receiverNameParam
    ? decodeURIComponent(receiverNameParam)
    : "User";

  async function handleTransfer() {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/api/v1/account/transfer",
        {
          to: receiverId,
          amount: Number(amount),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Transfer failed");
    }
  }

  return (
    <div className="flex justify-center h-screen bg-gray-100">
      <div className="h-full flex flex-col justify-center">
        <div className="border h-min max-w-md p-4 space-y-8 w-96 bg-white shadow-lg rounded-lg">
          <div className="flex flex-col space-y-1.5 p-6">
            <h2 className="text-3xl font-bold text-center">Send Money</h2>
          </div>

          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-2xl text-white">
                  {receiverName?.charAt(0)?.toUpperCase()}
                </span>
              </div>
              <h3 className="text-2xl font-semibold">{receiverName}</h3>
            </div>

            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Amount (in Rs)</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="flex h-10 w-full rounded-md border px-3 py-2 text-sm"
                />
              </div>

              <button
                onClick={handleTransfer}
                className="w-full bg-green-500 hover:bg-green-600 text-white h-10 rounded-md"
              >
                Initiate Transfer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
