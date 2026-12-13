export const MFA_FLOW_STEPS = {
  VERIFY: "verify",
  SETUP: "setup",
  COMPLETE: "complete",
};

export function getMfaFlowStep(flowState) {
  if (!flowState) return MFA_FLOW_STEPS.VERIFY;
  switch (flowState.step) {
    case "setup":
      return MFA_FLOW_STEPS.SETUP;
    case "complete":
      return MFA_FLOW_STEPS.COMPLETE;
    default:
      return MFA_FLOW_STEPS.VERIFY;
  }
}
