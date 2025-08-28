import { describe, expect, it, vi } from "vitest";
import { Routine } from "../src/routine";

describe("Routine", () => {
  it("should return 'No Activity' when the time is outside defined time range", () => {
    vi.setSystemTime(new Date('2025-08-28T12:00:00Z'));
    const activity = Routine.activityAt();
    expect(activity).toBe('No Activity');
  })

  it.each(['06:30', '06:00', '06:59'])("should display 'Do Exercise' when time is between 6:00 and 6:59", (time: string) => {
    vi.setSystemTime(new Date(`2025-08-28T${time}:00Z`));
    const activity = Routine.activityAt();
    expect(activity).toBe('Do Exercise');
  })

  it.each(['07:15', '07:00', '07:59'])("should display 'Read and Study' when the time is between 7:00 and 7:59", (time: string) => {
    vi.setSystemTime(new Date(`2025-08-28T${time}:00Z`));
    const activity = Routine.activityAt();
    expect(activity).toBe('Read and Study');
  })

  it.each(['08:30', '08:00', '08:59'])("should display 'Have Breakfast' when the time is between 8:00 and 8:59", (time: string) => {
    vi.setSystemTime(new Date(`2025-08-28T${time}:00Z`));
    const activity = Routine.activityAt();
    expect(activity).toBe('Have Breakfast');
  })
})