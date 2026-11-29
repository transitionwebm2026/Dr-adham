import type { Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";
import type { VideoLabels } from "@/components/media/Video";

export const videoLabels = (locale: Locale): VideoLabels => {
  const ui = getUI(locale);
  return { play: ui.common.play, close: ui.common.closeVideo, soon: ui.common.videoSoon, follow: ui.common.followFacebook };
};
