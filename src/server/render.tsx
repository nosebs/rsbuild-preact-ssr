import { prerender } from "preact-iso";
import App from "../client/App";

export async function render() {
  const statusRef = { current: 200 };
  const { html } = await prerender(<App statusRef={statusRef} />);
  return { html, status: statusRef.current };
}
