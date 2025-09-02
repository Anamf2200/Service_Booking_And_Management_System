"use client"
import { useState, useEffect } from "react";
import { authApi, useLoginMutation, useSignUpMutation } from "../authRedux/authApi";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { setCredentials } from "../authRedux/authSlice";
import ProtectedPage from "../protectedPage";

const Register = () => {
  const router = useRouter();
  const { token, user } = useSelector((state) => state.auth);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [message, setmessage] = useState({ type: "", text: "" });
  const [loginMutation] = useLoginMutation();
  const dispatch = useDispatch();

  const [register, { isLoading, isSuccess, isError, error }] = useSignUpMutation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "customer",
    confirmPassword: "",
  });
  const [profileImage, setprofileImage] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginMutation(login).unwrap();
      dispatch(setCredentials({ token: response.token, user: response.user }));

      

      setmessage({ type: "success", text: "Login successful" });
      setLogin({ ...login, email: "", password: "" });

      router.push("/serviceList");
    } catch (err) {
      const message = err?.data?.error || "Login failed";
      setmessage({ type: "error", text: message });
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("confirmPassword", formData.confirmPassword);
    data.append("role", formData.role);
    data.append("phone", formData.phone);
    if (profileImage) data.append("profileImage", profileImage);

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await register(data).unwrap();
      alert("User registered successfully");
      setFormData({
        ...formData,
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "",
        phone: "",
      });
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  useEffect(() => {
    if (token && user) {
      router.replace("/serviceList");
    }
  }, [token, user, router]);

  return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfbf9] p-6">
        <div className="w-full max-w-6xl bg-white shadow-xl rounded-3xl grid md:grid-cols-2 overflow-hidden border border-[#e6d5c3]">
          
          {/* Login Form */}
          <div className="p-8 md:p-12 bg-[#f5ede6] flex flex-col justify-center">
            <h2 className="text-3xl font-extrabold text-[#3b3a36] text-center">Welcome Back</h2>
            <p className="text-center text-[#6b645c] text-sm mb-6">
              Login to manage your services and bookings
            </p>

            <form className="space-y-5" onSubmit={handleLogin}>
              <div>
                <label className="block text-sm font-medium text-[#6b645c]">Email</label>
                <input
                  type="email"
                  value={login.email}
                  onChange={(e) => setLogin({ ...login, email: e.target.value })}
                  required
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#6b645c]">Password</label>
                <input
                  type="password"
                  value={login.password}
                  onChange={(e) => setLogin({ ...login, password: e.target.value })}
                  required
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#c59a6d] text-white font-semibold py-3 rounded-xl hover:bg-[#b68a5f] transition"
              >
                Login
              </button>

              {message && (
                <p
                  className={`text-sm text-center ${
                    message.type === "success" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {message.text}
                </p>
              )}
            </form>
          </div>

          {/* Sign Up Form */}
          <div className="p-8 md:p-12 bg-white">
            <h2 className="text-3xl font-extrabold text-[#3b3a36] text-center">Create Account</h2>
            <p className="text-center text-[#6b645c] text-sm mb-6">
              Sign up and start exploring services today!
            </p>

            <form className="grid gap-5" onSubmit={handleRegister}>
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-[#6b645c]">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-[#6b645c]">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                  placeholder="example@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-[#6b645c]">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  pattern="\d{11}"
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                  placeholder="03XXXXXXXXX"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-[#6b645c]">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                >
                  <option value="customer">Customer</option>
                  <option value="serviceprovider">Service Provider</option>
                </select>
              </div>

              {/* Profile Image */}
              <div>
                <label className="block text-sm font-medium text-[#6b645c]">Profile Image</label>
                <input
                  type="file"
                  onChange={(e) => setprofileImage(e.target.files[0])}
                  accept="image/*"
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                />
              </div>

              {/* Password + Confirm */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#6b645c]">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#6b645c]">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    disabled={isLoading}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                    className="w-full mt-1 px-4 py-3 rounded-xl border border-[#e6d5c3] bg-[#fdfbf9] text-[#3b3a36] focus:ring-2 focus:ring-[#c59a6d] outline-none"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#c59a6d] text-white font-semibold py-3 rounded-xl hover:bg-[#b68a5f] transition"
              >
                Sign Up
              </button>

              {isError && (
                <p className="text-red-500 text-sm mt-2">
                  ⚠️ {error?.data?.error || "Something went wrong"}
                </p>
              )}
              {isSuccess && (
                <p className="text-green-600 text-sm mt-2">✅ Registered successfully!</p>
              )}
            </form>
          </div>
        </div>
      </div>
  );
};

export default Register;
