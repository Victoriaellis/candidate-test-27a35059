import { useSelector, useDispatch } from "react-redux";
import { DashboardRootState, DashboardDispatch } from "../store";
import { updateWorkStatus } from "../store/userSlice";
import { WorkStatus } from "../../shared/types";
import { emit } from "../../shared/event-bus";
import { Search, Eye, BellOff } from "lucide-react";
import { WorkStatusButton } from "./WorkStatusButton";
import { useEffect, useState } from "react";

export const WorkStatusCard = ({ className = "" }: { className?: string }) => {
  const { profile } = useSelector((state: DashboardRootState) => state.user);
  const dispatch = useDispatch<DashboardDispatch>();

  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleStatusChange = (status: WorkStatus) => {
    dispatch(updateWorkStatus(status));
    emit("freelancer.workStatusUpdated", {
      id: profile.id,
      workStatus: status,
    });
    setShowConfirmation(true);
  };

  useEffect(() => {
    if (!showConfirmation) return;

    const timeout = setTimeout(() => {
      setShowConfirmation(false);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [showConfirmation]);

  return (
    <div className={`bg-white rounded-lg shadow-sm p-6 h-full ${className}`}>
      <h3 className="text-lg font-medium mb-4 pb-3 border-b border-gray-200 flex gap-2 items-center">
        Your Work Status
        {showConfirmation && (
          <p className="text-sm text-green-600 flex items-center gap-1">
            <span aria-hidden>✓</span>
            Status updated
          </p>
        )}
      </h3>
      <div className="py-2 flex flex-col gap-3">
        <WorkStatusButton
          label="Currently looking for work"
          icon={<Search size={20} aria-hidden />}
          isActive={profile.workStatus === "looking"}
          onClick={() => handleStatusChange("looking")}
        />

        <WorkStatusButton
          label="Passively looking for work"
          icon={<Eye size={20} aria-hidden />}
          isActive={profile.workStatus === "passive"}
          onClick={() => handleStatusChange("passive")}
        />

        <WorkStatusButton
          label="Don't want to hear about work"
          icon={<BellOff size={20} aria-hidden />}
          isActive={profile.workStatus === "not_looking"}
          onClick={() => handleStatusChange("not_looking")}
        />
      </div>
      {profile.lastUpdatedAt && (
        <p className="mt-4 text-xs text-gray-400">
          Last updated:{" "}
          {new Date(profile.lastUpdatedAt).toLocaleString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
            day: "numeric",
            month: "short",
          })}
        </p>
      )}
      {profile.workStatus === "not_looking" && (
        <p className="mt-4 text-sm text-gray-500">
          While paused, you won’t receive new job matches or emails.
        </p>
      )}
    </div>
  );
};
