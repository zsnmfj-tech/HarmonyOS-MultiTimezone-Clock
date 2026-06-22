/**
 * DateTime utility class for time formatting and manipulation
 */
export class DateTime {
  private date: Date

  constructor(date?: Date) {
    this.date = date || new Date()
  }

  /**
   * Format date/time according to pattern
   * Supported patterns:
   * - YYYY: 4-digit year
   * - MM: 2-digit month
   * - DD: 2-digit day
   * - HH: 2-digit hour (24h)
   * - mm: 2-digit minute
   * - ss: 2-digit second
   */
  format(pattern: string): string {
    const year = this.date.getFullYear()
    const month = String(this.date.getMonth() + 1).padStart(2, '0')
    const day = String(this.date.getDate()).padStart(2, '0')
    const hours = String(this.date.getHours()).padStart(2, '0')
    const minutes = String(this.date.getMinutes()).padStart(2, '0')
    const seconds = String(this.date.getSeconds()).padStart(2, '0')

    let result = pattern
      .replace(/YYYY/g, String(year))
      .replace(/MM/g, month)
      .replace(/DD/g, day)
      .replace(/HH/g, hours)
      .replace(/mm/g, minutes)
      .replace(/ss/g, seconds)

    return result
  }

  /**
   * Get the date object
   */
  getDate(): Date {
    return this.date
  }

  /**
   * Get year
   */
  getYear(): number {
    return this.date.getFullYear()
  }

  /**
   * Get month (1-12)
   */
  getMonth(): number {
    return this.date.getMonth() + 1
  }

  /**
   * Get day of month
   */
  getDay(): number {
    return this.date.getDate()
  }

  /**
   * Get hours (0-23)
   */
  getHours(): number {
    return this.date.getHours()
  }

  /**
   * Get minutes (0-59)
   */
  getMinutes(): number {
    return this.date.getMinutes()
  }

  /**
   * Get seconds (0-59)
   */
  getSeconds(): number {
    return this.date.getSeconds()
  }
}

/**
 * Timezone offset calculator
 */
export class TimezoneOffset {
  private static readonly TIMEZONES: Map<string, number> = new Map([
    ['UTC', 0],
    ['GMT', 0],
    ['Asia/Shanghai', 8],
    ['Asia/Hong_Kong', 8],
    ['Asia/Tokyo', 9],
    ['Asia/Bangkok', 7],
    ['Asia/Singapore', 8],
    ['Asia/Dubai', 4],
    ['Asia/Kolkata', 5.5],
    ['Europe/London', 0],
    ['Europe/Paris', 1],
    ['Europe/Berlin', 1],
    ['Europe/Moscow', 3],
    ['America/New_York', -5],
    ['America/Chicago', -6],
    ['America/Denver', -7],
    ['America/Los_Angeles', -8],
    ['America/Anchorage', -9],
    ['America/Honolulu', -10],
    ['America/Sao_Paulo', -3],
    ['America/Argentina/Buenos_Aires', -3],
    ['Australia/Sydney', 10],
    ['Australia/Melbourne', 10],
    ['Australia/Brisbane', 10],
    ['Pacific/Auckland', 12],
  ])

  /**
   * Get offset hours for a timezone
   */
  static getOffset(timezone: string): number {
    return this.TIMEZONES.get(timezone) || 0
  }

  /**
   * Get all available timezones
   */
  static getAllTimezones(): string[] {
    return Array.from(this.TIMEZONES.keys())
  }
}
