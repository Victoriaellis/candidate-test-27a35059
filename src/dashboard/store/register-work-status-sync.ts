import { subscribe } from "../../shared/event-bus";
import { updateWorkStatus } from "./userSlice";
import type { DashboardDispatch } from "./index";
import type { WorkStatusUpdatedPayload } from "../../shared/types";

export function registerWorkStatusSync(dispatch: DashboardDispatch) {
  return subscribe(
    "freelancer.workStatusUpdated",
    (payload: WorkStatusUpdatedPayload) => {
      dispatch(updateWorkStatus(payload.workStatus));
    },
  );
}
