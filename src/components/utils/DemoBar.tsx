import { isDemo } from "@/app/baseQuery";
import { resetApis } from "@/app/store";
import { resetDemoData } from "@/mock/server";
import { clearSession } from "@/lib/session";

const DemoBar = () => {
  if (!isDemo) return null;

  const reset = () => {
    resetDemoData();
    clearSession();
    resetApis();
  };

  return (
    <div className="bg-primary text-primary-foreground dark:border-b dark:bg-card dark:text-foreground">
      <div className="container flex h-9 items-center justify-center gap-2 text-center text-xs">
        <span className="truncate opacity-80">Portfolio demo: orders and accounts are saved in your browser only.</span>
        <button onClick={reset} className="shrink-0 font-semibold underline-offset-4 hover:underline">
          Reset data
        </button>
      </div>
    </div>
  );
};

export default DemoBar;
