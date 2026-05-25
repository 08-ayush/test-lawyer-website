"use client";

import { RangeCalendar } from "@/components/ui/calendar-rac";
import { getLocalTimeZone, today } from "@internationalized/date";
import { useState } from "react";
import type { DateRange } from "react-aria-components";

const timeZone = getLocalTimeZone();

function formatDateLabel(value: DateRange | null, key: "start" | "end") {
  if (!value) {
    return "Select a date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(value[key].toDate(timeZone));
}

function formatRangeLabel(value: DateRange | null) {
  if (!value) {
    return "Select your preferred consultation window";
  }

  return `${value.start.toString()} — ${value.end.toString()}`;
}

function Component() {
  const now = today(timeZone);
  const [date, setDate] = useState<DateRange | null>({
    start: now,
    end: now.add({ days: 6 }),
  });

  const inquiryHref = date
    ? `mailto:contact@vanguardlegalnyc.com?subject=${encodeURIComponent("Consultation window request")}&body=${encodeURIComponent(
        `Hello Vanguard Legal NYC,%0D%0A%0D%0AI would like to request a confidential consultation for the following window:%0D%0A${date.start.toString()} — ${date.end.toString()}%0D%0A%0D%0APlease let me know the next steps.`,
      )}`
    : "mailto:contact@vanguardlegalnyc.com";

  return (
    <div className="calendar-demo">
      <div className="calendar-demo-header">
        <p className="eyebrow">Preferred availability</p>
        <p className="calendar-demo-range">{formatRangeLabel(date)}</p>
      </div>
      <div className="calendar-chip-row">
        <div className="calendar-chip">
          <span className="calendar-chip-label">From</span>
          <strong>{formatDateLabel(date, "start")}</strong>
        </div>
        <div className="calendar-chip">
          <span className="calendar-chip-label">To</span>
          <strong>{formatDateLabel(date, "end")}</strong>
        </div>
      </div>
      <RangeCalendar
        className="calendar-demo-widget"
        visibleDuration={{ months: 2 }}
        value={date}
        onChange={setDate}
      />
      <a className="calendar-demo-cta" href={inquiryHref}>
        Request this window
      </a>
      <p
        className="calendar-demo-note"
        role="region"
        aria-live="polite"
      >
        Range calendar -{" "}
        <a
          className="calendar-demo-link"
          href="https://react-spectrum.adobe.com/react-aria/DateRangePicker.html"
          target="_blank"
          rel="noopener nofollow"
        >
          React Aria
        </a>
      </p>
    </div>
  );
}

export { Component };