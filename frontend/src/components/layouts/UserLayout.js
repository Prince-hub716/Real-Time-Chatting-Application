export default function UserLayout({ user, onlineUsersId }) {
  return (
    <div className="relative flex min-w-0 items-center">
      <img
        className="h-11 w-11 rounded-2xl bg-slate-100 object-cover ring-2 ring-white dark:bg-slate-800 dark:ring-slate-700"
        src={user?.photoURL}
        alt=""
      />
      <span className="ml-3 block truncate font-semibold text-slate-700 dark:text-slate-200">
        {user?.displayName}
      </span>
      {onlineUsersId?.includes(user?.uid) ? (
        <span className="absolute bottom-0 left-8 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900 dark:bg-emerald-400"></span>
      ) : (
        <span className="absolute bottom-0 left-8 h-3.5 w-3.5 rounded-full border-2 border-white bg-slate-400 dark:border-slate-900"></span>
      )}
    </div>
  );
}
