// Custom events for Vercel Web Analytics. Only the kind of action is sent, never names,
// birthdays, questions or anything else a visitor typed. Events show up in the Vercel
// dashboard on plans that include custom events; elsewhere they are simply ignored.
import { track as vercelTrack } from "@vercel/analytics";

export const track = (name: string, props?: Record<string, string | number | boolean>) => {
  try { vercelTrack(name, props); } catch { /* analytics blocked or not loaded: fine */ }
};
