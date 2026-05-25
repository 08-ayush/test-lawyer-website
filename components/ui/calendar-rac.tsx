"use client"

import { cn } from "@/lib/utils"
import { getLocalTimeZone, today } from "@internationalized/date"
import { ComponentProps } from "react"
import {
  Button,
  CalendarCell as CalendarCellRac,
  CalendarGridBody as CalendarGridBodyRac,
  CalendarGridHeader as CalendarGridHeaderRac,
  CalendarGrid as CalendarGridRac,
  CalendarHeaderCell as CalendarHeaderCellRac,
  Calendar as CalendarRac,
  Heading as HeadingRac,
  RangeCalendar as RangeCalendarRac,
  composeRenderProps,
} from "react-aria-components"
import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons"

interface BaseCalendarProps {
  className?: string
}

type CalendarProps = ComponentProps<typeof CalendarRac> & BaseCalendarProps
type RangeCalendarProps = ComponentProps<typeof RangeCalendarRac> &
  BaseCalendarProps

const CalendarGrids = ({
  months = 1,
  isRange = false,
}: {
  months?: number
  isRange?: boolean
}) => {
  const monthOffsets = Array.from({ length: months }, (_, index) => index)

  return (
    <div
      className={cn(
        "rac-calendar-grids",
        months > 1 && "rac-calendar-grids-multiple",
      )}
    >
      {monthOffsets.map((offset) => (
        <CalendarGridComponent
          key={offset}
          isRange={isRange}
          offset={offset}
        />
      ))}
    </div>
  )
}

const CalendarHeader = () => (
  <header className="rac-calendar-header">
    <Button
      slot="previous"
      className="rac-calendar-nav"
    >
      <ChevronLeftIcon className="rac-calendar-nav-icon" />
    </Button>
    <HeadingRac className="rac-calendar-title" />
    <Button
      slot="next"
      className="rac-calendar-nav"
    >
      <ChevronRightIcon className="rac-calendar-nav-icon" />
    </Button>
  </header>
)

const CalendarGridComponent = ({
  isRange = false,
  offset = 0,
}: {
  isRange?: boolean
  offset?: number
}) => {
  const now = today(getLocalTimeZone())

  return (
    <CalendarGridRac
      className="rac-calendar-grid"
      offset={offset === 0 ? undefined : { months: offset }}
    >
      <CalendarGridHeaderRac className="rac-calendar-weekdays">
        {(day) => (
          <CalendarHeaderCellRac className="rac-calendar-weekday">
            {day}
          </CalendarHeaderCellRac>
        )}
      </CalendarGridHeaderRac>
      <CalendarGridBodyRac className="rac-calendar-body">
        {(date) => (
          <CalendarCellRac
            date={date}
            className={cn(
              "rac-calendar-cell",
              isRange && "rac-calendar-cell-range",
              date.compare(now) === 0 && "rac-calendar-cell-today",
            )}
          />
        )}
      </CalendarGridBodyRac>
    </CalendarGridRac>
  )
}

const Calendar = ({ className, ...props }: CalendarProps) => {
  const visibleMonths = props.visibleDuration?.months ?? 1

  return (
    <CalendarRac
      {...props}
      className={composeRenderProps(className, (className) =>
        cn("rac-calendar-root", className),
      )}
    >
      <CalendarHeader />
      <CalendarGrids months={visibleMonths} />
    </CalendarRac>
  )
}

const RangeCalendar = ({ className, ...props }: RangeCalendarProps) => {
  const visibleMonths = props.visibleDuration?.months ?? 1

  return (
    <RangeCalendarRac
      {...props}
      className={composeRenderProps(className, (className) =>
        cn("rac-calendar-root", className),
      )}
    >
      <CalendarHeader />
      <CalendarGrids months={visibleMonths} isRange />
    </RangeCalendarRac>
  )
}

export { Calendar, RangeCalendar }