import ForgotPassword from "@/modules/auth/pages/ForgotPassword/ForgotPassword";
import Login from "@/modules/auth/pages/Login/Login";
import SignUp from "@/modules/auth/pages/SignUp/SignUp";

const authRoutes = [
  {
    path: "auth",
    children: [
      { path: "login", element: <Login /> },
      { path: "sign-up", element: <SignUp /> },
      { path: "forgot-password", element: <ForgotPassword /> },
    ],
  },
];

export default authRoutes;
