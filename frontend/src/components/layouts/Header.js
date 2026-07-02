import { LogoutIcon } from "@heroicons/react/outline";
import { useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";
import Logout from "../accounts/Logout";
import ThemeToggler from "./ThemeToggler";

export default function Header() {
  const [modal, setModal] = useState(false);

  const { currentUser } = useAuth();

  return (
    <>
      <nav className="sticky top-0 z-20 border-b border-white/60 bg-white/75 px-3 py-3 text-sm text-slate-900 shadow-sm backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/70 dark:text-white">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 via-teal-400 to-amber-300 text-lg font-black text-white shadow-lg shadow-sky-500/20">
              C
            </span>
            <span className="self-center text-xl font-black tracking-tight text-slate-950 dark:text-white">
              Chatterly
            </span>
          </Link>
          <div className="flex items-center gap-2 md:order-2">
            <ThemeToggler />

            {currentUser && (
              <>
                <button
                  className="rounded-2xl p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none dark:text-slate-300 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                  onClick={() => setModal(true)}
                >
                  <LogoutIcon className="h-6 w-6" aria-hidden="true" />
                </button>

                <Link
                  to="/profile"
                  className="rounded-full bg-white p-1 text-sm shadow-md ring-1 ring-slate-200 transition hover:scale-105 dark:bg-slate-800 dark:ring-slate-700"
                >
                  <img
                    className="h-9 w-9 rounded-full"
                    src={currentUser.photoURL}
                    alt=""
                  />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      {modal && <Logout modal={modal} setModal={setModal} />}
    </>
  );
}
