"use client";

import type { Dict } from "@/lib/i18n";
import { ScrollSteps } from "@/components/site/scroll-steps/ScrollSteps";
import { StepVisual } from "./StepVisual";

/** "A day at the clinic": seven pinned steps, each with a piece of product UI. */
export function WorkflowScroll({ dict }: { dict: Dict }) {
  return (
    <ScrollSteps
      headingId="workflow-title"
      title={dict.flow.title}
      lead={dict.flow.lead}
      steps={dict.flow.steps}
      renderVisual={(i) => <StepVisual index={i} dict={dict} />}
      stepOf={dict.flowVisual.stepOf}
      note={dict.common.illustrative}
    />
  );
}
