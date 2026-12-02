/**
 * Prefix a root-relative path with the deploy base (e.g. "/Portfolio" on
 * narayan-shanku.github.io, "" on a custom domain). Leaves external URLs,
 * mailto: links and bare #anchors untouched.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const url = (path: string) => (path.startsWith("/") ? `${base}${path}` : path);
