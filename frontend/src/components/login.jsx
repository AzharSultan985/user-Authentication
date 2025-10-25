import { useState, useContext, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { LoginformData, setLoginFormData ,HandleLogin} = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();
  const passedEmail = location.state?.email || "";


  useEffect(() => {
    if (passedEmail) {
      setLoginFormData((prev) => ({ ...prev, email: passedEmail }));
    }
  }, [passedEmail, setLoginFormData]);

  const handleChange = (e) =>
    setLoginFormData({ ...LoginformData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
     
    const isLogin=await  HandleLogin()
    setLoading(false);
     if (isLogin) {
      
       navigate("/");
     }

    } catch (err) {
      setError("Something went wrong! Please try again.");
    }

    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=1470&q=80')`,
      }}
    >
      <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl max-w-md w-full border border-gray-200">
        <div className="flex justify-center items-center gap-2 mb-6">
          <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <span className="text-4xl">👋</span>
        </div>

        <p className="text-center text-gray-600 mb-8 text-sm">
          Please enter your credentials to access your account.
        </p>

        {error && (
          <div className="text-red-500 text-center bg-red-50 py-2 rounded-lg mb-4 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={LoginformData.email || ""}
              onChange={handleChange}
              placeholder="example@mail.com"
              className="w-full px-5 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-gray-700 mb-2 font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={LoginformData.password || ""}
              onChange={handleChange}
              placeholder="********"
              className="w-full px-5 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-10 mt-4 right-4  flex items-center text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl hover:from-blue-600 hover:to-purple-600 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 text-sm text-gray-600 text-center">
          <p>
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
