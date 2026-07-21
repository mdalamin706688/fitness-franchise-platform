import type { Metadata } from "next";
import ScheduleClient from "./ScheduleClient";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "Real-time ISI® class schedules with Mindbody-style caching across 60+ franchise locations.",
};

export default function SchedulePage() {
  return <ScheduleClient />;
}
