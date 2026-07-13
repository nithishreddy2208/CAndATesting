import { forwardRef, useId, useRef, useState } from 'react';
import DatePicker from 'react-datepicker';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import 'react-datepicker/dist/react-datepicker.css';
import './MatInput.scss';
import './MatDatepicker.scss';

dayjs.extend(customParseFormat);

const DISPLAY_FORMAT = 'DD/MM/YYYY';
const ISO_FORMAT = 'YYYY-MM-DD';

interface MatDatepickerProps {
  /** Floating label text (same role as <mat-label>). */
  label: string;
  /** ISO `YYYY-MM-DD` string (matches the rest of the form). Empty string for unset. */
  value: string;
  /** Called with the new ISO `YYYY-MM-DD` string (or empty string when cleared). */
  onChange: (isoValue: string) => void;
  onBlur?: () => void;
  /** Maximum selectable date as ISO `YYYY-MM-DD`. */
  max?: string;
  /** Minimum selectable date as ISO `YYYY-MM-DD`. */
  min?: string;
  error?: string | null;
  disabled?: boolean;
  containerClassName?: string;
  name?: string;
  id?: string;
  'data-testid'?: string;
}

function isoToDate(iso: string): Date | null {
  if (!iso) return null;
  const d = dayjs(iso, ISO_FORMAT, true);
  return d.isValid() ? d.toDate() : null;
}

function dateToIso(date: Date | null): string {
  if (!date) return '';
  return dayjs(date).format(ISO_FORMAT);
}

export const MatDatepicker = forwardRef<HTMLInputElement, MatDatepickerProps>(
  function MatDatepicker(
    {
      label,
      value,
      onChange,
      onBlur,
      max,
      min,
      error,
      disabled,
      containerClassName,
      name,
      id,
      'data-testid': dataTestid,
    },
    ref
  ) {
    const reactId = useId();
    const inputId = id ?? reactId;
    const [focused, setFocused] = useState(false);
    /** When true, show the year-picker grid instead of the day grid (mimics
        Angular Material's multi-year view that opens after clicking the
        month-year header). */
    const [yearMode, setYearMode] = useState(false);
    const pickerRef = useRef<DatePicker>(null);

    const selectedDate = isoToDate(value);
    const hasValue = !!selectedDate;
    const floating = focused || hasValue;

    const wrapperClass = [
      'mat-form-field',
      'mat-datepicker-field',
      floating ? 'mat-form-field--floating' : '',
      error ? 'mat-form-field--error' : '',
      focused ? 'mat-form-field--focused' : '',
      disabled ? 'mat-form-field--disabled' : '',
      containerClassName ?? '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={wrapperClass}>
        <label
          htmlFor={inputId}
          className={`mat-label ${floating ? 'mat-label--floating' : ''}`}
        >
          {label}
        </label>
        <div className="mat-input-row">
          <DatePicker
            ref={pickerRef}
            id={inputId}
            name={name}
            selected={selectedDate}
            onChange={(date: Date | null) => {
              onChange(dateToIso(date));
              setYearMode(false);
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false);
              onBlur?.();
            }}
            onCalendarClose={() => {
              setFocused(false);
              setYearMode(false);
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText=""
            maxDate={isoToDate(max ?? '') ?? undefined}
            minDate={isoToDate(min ?? '') ?? undefined}
            disabled={disabled}
            autoComplete="off"
            showPopperArrow={false}
            popperPlacement="bottom-start"
            calendarClassName="mat-calendar"
            formatWeekDay={(name) => name.slice(0, 2)}
            showYearPicker={yearMode}
            yearItemNumber={24}
            renderCustomHeader={({
              date,
              decreaseMonth,
              increaseMonth,
              decreaseYear,
              increaseYear,
              prevMonthButtonDisabled,
              nextMonthButtonDisabled,
              prevYearButtonDisabled,
              nextYearButtonDisabled,
            }) => (
              <div className="mat-calendar-header">
                <button
                  type="button"
                  className="mat-calendar-period"
                  onClick={() => setYearMode((v) => !v)}
                  aria-label="Choose month and year"
                >
                  <span>
                    {yearMode
                      ? dayjs(date).format('YYYY')
                      : dayjs(date).format('MMMM YYYY').toUpperCase()}
                  </span>
                  <svg
                    className={`mat-calendar-period-arrow ${
                      yearMode ? 'mat-calendar-period-arrow--up' : ''
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 5"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 10,0 5,5" fill="currentColor" />
                  </svg>
                </button>
                <div className="mat-calendar-spacer" />
                <button
                  type="button"
                  className="mat-calendar-nav"
                  onClick={yearMode ? decreaseYear : decreaseMonth}
                  disabled={
                    yearMode ? prevYearButtonDisabled : prevMonthButtonDisabled
                  }
                  aria-label={yearMode ? 'Previous years' : 'Previous month'}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="mat-calendar-nav"
                  onClick={yearMode ? increaseYear : increaseMonth}
                  disabled={
                    yearMode ? nextYearButtonDisabled : nextMonthButtonDisabled
                  }
                  aria-label={yearMode ? 'Next years' : 'Next month'}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            )}
            customInput={
              <input
                ref={ref}
                className="mat-input"
                data-testid={dataTestid}
                inputMode="numeric"
              />
            }
          />
          <button
            type="button"
            className="mat-datepicker-toggle"
            aria-label="Open calendar"
            tabIndex={-1}
            disabled={disabled}
            onClick={() => {
              pickerRef.current?.setFocus();
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </button>
        </div>
        <div className="mat-input-underline" />
        {error ? <span className="error">{error}</span> : null}
      </div>
    );
  }
);

export { DISPLAY_FORMAT as MAT_DATEPICKER_DISPLAY_FORMAT };
