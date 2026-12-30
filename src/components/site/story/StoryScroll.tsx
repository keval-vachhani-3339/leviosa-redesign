"use client";

import type { Dict } from "@/lib/i18n";
import { ScrollSteps } from "@/components/site/scroll-steps/ScrollSteps";
import { StoryVisual } from "./StoryVisual";

/** "Our story": the four steps from leviosa.is/story, pinned one per scroll like the workflow on Home. */
export function StoryScroll({ dict }: { dict: Dict }) {
  const t = dict.aboutPage;
  return (
    <ScrollSteps
      headingId="story-title"
      title={t.storyTitle}
      lead={t.storyLead}
      steps={t.story}
      renderVisual={(i) => <StoryVisual index={i} v={t.storyVisual} />}
      stepOf={dict.flowVisual.stepOf}
      note={dict.common.illustrative}
    />
  );
}
