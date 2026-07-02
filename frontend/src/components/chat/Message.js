import { format } from "timeago.js";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Message({ message, self }) {
  return (
    <>
      <li
        className={classNames(
          self !== message.sender ? "justify-start" : "justify-end",
          "flex"
        )}
      >
        <div>
          <div
            className={classNames(
              self !== message.sender
                ? "border border-white/80 bg-white text-slate-700 shadow-md shadow-slate-200/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:shadow-black/10"
                : "bg-gradient-to-br from-sky-500 to-teal-500 text-white shadow-lg shadow-sky-500/20",
              "relative max-w-xl rounded-3xl px-4 py-3"
            )}
          >
            <span className="block font-medium leading-relaxed">
              {message.message}
            </span>
          </div>
          <span
            className={classNames(
              self !== message.sender ? "text-left" : "text-right",
              "mt-1 block px-2 text-xs font-medium text-slate-400 dark:text-slate-500"
            )}
          >
            {format(message.createdAt)}
          </span>
        </div>
      </li>
    </>
  );
}
