import { useDispatch } from "react-redux";
import { WorkStatusCard } from "./WorkStatusCard";
import { StatsSummary } from "./StatsSummary";
import { RecentJobs } from "./RecentJobs";
import { useEffect } from "react";
import { registerWorkStatusSync } from "../store/register-work-status-sync";

export const Dashboard = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = registerWorkStatusSync(dispatch);
    return unsubscribe;
  }, [dispatch]);

  return (
    <div className="p-8">
      <header className="mb-8">
        <h1 className="text-2xl mb-2">Welcome to your Dashboard</h1>
        <p className="text-base text-gray-700">
          Track your freelance business at a glance
        </p>
      </header>

      <StatsSummary />

      <div className="grid grid-cols-3 gap-6">
        <WorkStatusCard className="h-full" />
        <RecentJobs className="col-span-2 h-full" />
      </div>
    </div>
  );
};
