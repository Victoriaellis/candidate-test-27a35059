import { subscribe } from "../../shared/event-bus";
import { updateWorkStatus } from "./userSlice";
import type { NavDispatch } from "./index";
import type { WorkStatusUpdatedPayload } from "../../shared/types";

export function registerWorkStatusSync(dispatch: NavDispatch) {
  return subscribe(
    "freelancer.workStatusUpdated",
    (payload: WorkStatusUpdatedPayload) => {
      dispatch(updateWorkStatus(payload.workStatus));
    },
  );
}
