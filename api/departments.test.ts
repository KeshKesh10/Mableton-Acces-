import assert from "node:assert/strict";
import { test } from "node:test";
import departments from "../src/data/departments.json" with { type: "json" };
import {
  departmentDetailLabels,
  departmentGuides,
} from "../src/data/department-guides.ts";
import type { Language } from "../src/types/service.ts";
import { meetingTranslations } from "../src/translations/meeting.ts";

const languages: Language[] = ["en", "es", "zh", "vi", "ko", "pt"];

test("every City department has resident guidance in all supported languages", () => {
  assert.deepEqual(
    Object.keys(departmentGuides).sort(),
    departments.map((department) => department.id).sort(),
  );
  for (const department of departments) {
    for (const language of languages) {
      const guide = departmentGuides[department.id]?.[language];
      assert.ok(guide?.trim(), `${department.id} is missing ${language} guidance`);
      assert.notEqual(guide, department.description[language]);
    }
  }
});

test("department expansion labels are translated consistently", () => {
  const expectedKeys = Object.keys(departmentDetailLabels.en).sort();
  for (const language of languages) {
    const labels = departmentDetailLabels[language];
    assert.deepEqual(Object.keys(labels).sort(), expectedKeys);
    for (const value of Object.values(labels)) assert.ok(value.trim());
  }
});

test("meeting, accordion, and PDF controls have labels in every language", () => {
  const expectedKeys = Object.keys(meetingTranslations.en).sort();
  for (const language of languages) {
    const labels = meetingTranslations[language];
    assert.deepEqual(Object.keys(labels).sort(), expectedKeys);
    for (const value of Object.values(labels)) assert.ok(value.trim());
  }
});
