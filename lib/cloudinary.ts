/** Turns a logo into a light silhouette for the dark theme: keys out a white backdrop, trims the empty padding, then tints it. */
export const monoLogo = (src: string) =>
  src.replace("/upload/", "/upload/e_make_transparent:12/e_trim/e_colorize:100,co_rgb:f5f5f5/");

/** Keeps a logo's own colours; only trims the empty padding around it. */
export const trimLogo = (src: string) => src.replace("/upload/", "/upload/e_trim/");
