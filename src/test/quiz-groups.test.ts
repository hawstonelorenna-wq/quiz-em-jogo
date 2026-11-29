import { describe, expect, it } from "vitest";
import { majorityGroups } from "@/components/quiz-store";

describe("Player result groups", () => {
  it("groups a majority of first answers in the first board", () => {
    expect(majorityGroups([0, 0, 0, 0, 1, 2])).toEqual([0]);
  });

  it("groups a majority of second answers in the second board", () => {
    expect(majorityGroups([1, 1, 1, 1, 0, 2])).toEqual([1]);
  });

  it("groups a majority of third answers in the third board", () => {
    expect(majorityGroups([2, 2, 2, 2, 0, 1])).toEqual([2]);
  });

  it("uses the most frequent answer even without an absolute majority", () => {
    expect(majorityGroups([2, 2, 2, 1, 1, 0])).toEqual([2]);
  });

  it("places every tie in the intermediate board", () => {
    expect(majorityGroups([0, 0, 0, 1, 1, 1])).toEqual([1]);
    expect(majorityGroups([0, 0, 1, 1, 2, 2])).toEqual([1]);
    expect(majorityGroups([0, 0, 0, 2, 2, 2])).toEqual([1]);
    expect(majorityGroups([1, 1, 1, 2, 2, 2])).toEqual([1]);
  });

  it("does not group unanswered or invalid answers", () => {
    expect(majorityGroups([])).toEqual([]);
    expect(majorityGroups([null, null, -1, 3])).toEqual([]);
  });
});