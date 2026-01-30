import { GoogleAuthProvider, getAuth, signInWithPopup } from "firebase/auth";
import { app } from "../firebase";
import { useDispatch } from "react-redux";
import { signInSuccess } from "../redux/user/userSlice";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

export default function OAuth() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleGoogleClick = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const auth = getAuth(app);

      const result = await signInWithPopup(auth, provider);

      const res = await fetch("api/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: result.user.displayName,
          email: result.user.email,
          photo: result.user.photoURL,
        }),
      });
      const data = await res.json();
      dispatch(signInSuccess(data));
      navigate("/");
    } catch (error) {
      console.log("couldnt sign in with google", error);
    }
  };
  return (
    <button
      type="button"
      onClick={handleGoogleClick}
      className="
        group flex items-center justify-center gap-3
        px-6 py-3 rounded-2xl
        font-medium transition-all duration-200
        text-gray-700 w-full max-w-xs mx-auto
        bg-white border-2 border-blue-100 hover:border-blue-300
        shadow-sm hover:shadow-[0_6px_20px_rgba(59,130,246,0.15)]
        hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
      "
    >
      <div className="
        flex items-center justify-center rounded-full w-8 h-8
        bg-white shadow-inner group-hover:bg-blue-50 transition-colors
      ">
        <FcGoogle className="w-5 h-5" />
      </div>
      <span className="font-medium text-sm sm:text-base">
        Continue with Google
      </span>
    </button>
  );
}
