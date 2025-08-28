import { describe, expect, it } from "vitest";
import { Routine } from "../src/routine";

describe("Routine", () => {
  it("should return empty string given empty string as time", () => {
    const activity = Routine.activityAt('');
    expect(activity).toBe('No Activity');
  })

  it.each(['6:30', '6:00', '6:59'])("should display 'Do Exercise' when time is between 6:00 and 6:59", (time: string) => {
    const activity = Routine.activityAt(time);
    expect(activity).toBe('Do Exercise');
  })

  it.each(['7:15', '7:00', '7:59'])("should display 'Read and Study' when the time is between 7:00 and 7:59", (time: string) => {
    const activity = Routine.activityAt(time);
    expect(activity).toBe('Read and Study');
  })

  it.each(['8:30', '8:00', '8:59'])("should display 'Have Breakfast' when the time is between 8:00 and 8:59", (time: string) => {
    const activity = Routine.activityAt(time);
    expect(activity).toBe('Have Breakfast');
  })
})