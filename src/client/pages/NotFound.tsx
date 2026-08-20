// src/pages/NotFound.tsx
import { useStatus } from "../ctx/StatusContext";

export default function NotFound() {
  useStatus(404);
  return <div>404 — Not Found</div>;
}
