import { Navigate } from "react-router-dom";

// VAQTINCHA: auth o'chirilgan — to'g'ridan-to'g'ri student dashboard ga yo'naltiramiz
export default function SignInPage() {
  return <Navigate to="/student" replace />;
}
