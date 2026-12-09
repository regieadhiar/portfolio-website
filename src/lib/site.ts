/**
 * Single source of truth for the site's public identity.
 * Override the origin with NEXT_PUBLIC_SITE_URL on deploy.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://regieadhiar.vercel.app";

export const SITE_NAME = "Regie Adhia R";

export const SITE_TITLE = "Regie Adhia R — Portfolio";

export const SITE_DESCRIPTION =
  "Portfolio of Regie Adhia R — informatics engineering student and web developer at EgyAdya Studio, building web apps, machine learning experiments and C++/OpenGL scene work.";

export const GITHUB_URL = "https://github.com/regieadhiar";
