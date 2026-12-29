import { type ContentVersion, contentVersions } from "../data/defineDataSet";

/** Only set in the URL, such as `?content=max&areas=on`. There are no controls. */
export type PreviewSettings = {
  content: ContentVersion;
  areas: boolean;
};

/** Messages between the catalog page and the preview in its iframe. */
export type PreviewMessage =
  | { type: "preview-ready" }
  | ({ type: "preview-settings" } & PreviewSettings);

export function parseSettings(params: URLSearchParams): PreviewSettings {
  const content = contentVersions.find((v) => v === params.get("content"));
  return {
    content: content ?? "normal",
    areas: params.get("areas") === "on",
  };
}

/** Default values are left out to keep the URL short. */
export function toQuery({ content, areas }: PreviewSettings) {
  const params = new URLSearchParams();
  if (content !== "normal") params.set("content", content);
  if (areas) params.set("areas", "on");
  const query = params.toString();
  return query ? `?${query}` : "";
}
