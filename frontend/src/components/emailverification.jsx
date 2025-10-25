import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";
export default function EmailVerification({  }) {
  const location = useLocation();
  const email = location.state?.email || ""; // Get email from navigate state
    const { HandleVerification} = useContext(AuthContext);
  const [code, setCode] = useState("");
const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  const isVerified = await HandleVerification(email, code);
  setLoading(false);
  
  if (isVerified) {
          navigate("/login", { state: { email} });
    // optionally navigate to login or dashboard
  }
};


  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1470&q=80')`,
      }}
    >
      <div className="bg-white bg-opacity-90 backdrop-blur-md p-10 rounded-2xl shadow-2xl max-w-md w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Verify Your Email
        </h2>
        {email && (
          <p className="text-gray-700 mb-4 text-center">
            Verification code sent to: <strong>{email}</strong>
          </p>
        )}
        {/* {error && <p className="text-red-500 mb-4 text-center">{error}</p>} */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Enter 6-digit code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="******"
              className="w-full px-5 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition text-center text-lg tracking-widest"
              maxLength={6}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:from-blue-600 hover:to-purple-600 transition"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>
        <p className="mt-6 text-sm text-gray-600 text-center">
          Didn't receive a code?{" "}
          <button className="text-blue-600 font-medium hover:underline">
            Resend
          </button>
        </p>
      </div>
    </div>
  );
}
