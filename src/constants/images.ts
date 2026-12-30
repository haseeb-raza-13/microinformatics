/** Sites whose images Next.js may resize. Also used by next.config.ts. */
export const IMAGE_HOSTS = [
  "res.cloudinary.com",
  "lh3.googleusercontent.com",
  "avatars.githubusercontent.com",
  "images.unsplash.com",
];

/** Images from any other site are shown as they are, because Next.js refuses to resize them. */
export const isExternalImage = (src: string) =>
  /^https?:/i.test(src) && !(URL.canParse(src) && IMAGE_HOSTS.includes(new URL(src).hostname));
