import { notFound } from "next/navigation";

// A 404 route has nothing to validate for instant navigation.
export const instant = false;

/** Unknown paths under /[lang] render [lang]/not-found.tsx inside the layout (player keeps playing). */
export default function CatchAll() {
  notFound();
}
