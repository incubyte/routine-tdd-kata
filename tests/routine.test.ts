import { describe, expect, it } from "vitest";
import { Routine } from "../src/routine";

describe("Routine", () => {
  it("should return empty string given empty string as time", () => {
    const activity = Routine.activityAt('');
    expect(activity).toBe('No Activity');
  })

  it("should display 'Do Exercise' when time is between 6:00 and 6:59", () => {
    const activity = Routine.activityAt('6:30');
    expect(activity).toBe('Do Exercise');
  })

  it("should display 'Read and Study' when the time is between 7:00 and 7:59", () => {
    const activity = Routine.activityAt('7:15');
    expect(activity).toBe('Read and Study');
  })

  it("should display 'Have Breakfast' when the time is between 8:00 and 8:59", () => {
    const activity = Routine.activityAt('8:30');
    expect(activity).toBe('Do Exercise');
  })
})