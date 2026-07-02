import { WelcomeSVG } from "../../utils/WelcomeSVG";

export default function Welcome() {
  return (
    <div className="bg-white/60 dark:bg-slate-950/40 lg:col-span-2 lg:block">
      <div className="flex min-h-[36rem] flex-col items-center justify-center px-6 py-10">
        <div className="max-w-xl opacity-90">
          <WelcomeSVG />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-white">
            Select a Chat to Start Messaging
          </h2>
          <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            Your conversations will open here.
          </p>
        </div>
      </div>
    </div>
  );
}
