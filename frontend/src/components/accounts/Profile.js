import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";
import { generateAvatar } from "../../utils/GenerateAvatar";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Profile() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [avatars, setAvatars] = useState([]);
  const [selectedAvatar, setSelectedAvatar] = useState();
  const [loading, setLoading] = useState(false);

  const { currentUser, updateUserProfile, setError } = useAuth();

  useEffect(() => {
    const fetchData = () => {
      const res = generateAvatar();
      setAvatars(res);
    };

    fetchData();
  }, []);

  useEffect(() => {
    setUsername(currentUser.displayName || "");
  }, [currentUser.displayName]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (selectedAvatar === undefined) {
      return setError("Please select an avatar");
    }

    try {
      setError("");
      setLoading(true);
      const user = currentUser;
      const profile = {
        displayName: username,
        photoURL: avatars[selectedAvatar],
      };
      await updateUserProfile(user, profile);
      navigate("/");
    } catch (e) {
      setError("Failed to update profile");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-2xl shadow-slate-200/70 backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-950/75 dark:shadow-black/20">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-300">
            Profile studio
          </p>
          <h2 className="mt-3 text-center text-3xl font-black tracking-tight text-slate-950 dark:text-white">
            Pick your avatar
          </h2>
        </div>
        <form className="space-y-6" onSubmit={handleFormSubmit}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {avatars.map((avatar, index) => (
              <button
                key={index}
                type="button"
                className={classNames(
                  index === selectedAvatar
                    ? "border-sky-400 bg-sky-50 shadow-lg shadow-sky-500/20 ring-4 ring-sky-100 dark:border-sky-400 dark:bg-sky-500/10 dark:ring-sky-500/10"
                    : "border-slate-200 bg-white hover:border-teal-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-teal-400",
                  "rounded-[1.5rem] border p-3 transition"
                )}
                onClick={() => setSelectedAvatar(index)}
              >
                <img
                  alt="avatar option"
                  className="mx-auto block h-28 w-28 rounded-2xl object-cover object-center sm:h-32 sm:w-32"
                  src={avatar}
                />
              </button>
            ))}
          </div>

          <div>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              className="relative block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-500/10"
              placeholder="Enter a Display Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-gradient-to-r from-sky-500 to-teal-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-600 hover:to-teal-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
