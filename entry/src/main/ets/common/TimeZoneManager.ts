import { TimezoneOffset } from './TimeUtils'

/**
 * TimeZoneManager handles timezone conversions and time display
 */
export class TimeZoneManager {
  /**
   * Get the UTC offset for a specific timezone
   */
  static getTimeZoneOffset(timezone: string): number {
    const offset = TimezoneOffset.getOffset(timezone)
    // Handle DST (Daylight Saving Time) - simplified approach
    return offset
  }

  /**
   * Get the current time in a specific timezone
   */
  static getTimeInZone(date: Date, timezone: string): string {
    const offset = this.getTimeZoneOffset(timezone)
    const utcTime = date.getTime() + date.getTimezoneOffset() * 60 * 1000
    const tzTime = new Date(utcTime + offset * 60 * 60 * 1000)

    const hours = String(tzTime.getHours()).padStart(2, '0')
    const minutes = String(tzTime.getMinutes()).padStart(2, '0')
    const seconds = String(tzTime.getSeconds()).padStart(2, '0')

    return `${hours}:${minutes}:${seconds}`
  }

  /**
   * Get full date and time in a specific timezone
   */
  static getDateTimeInZone(date: Date, timezone: string): {date: string, time: string} {
    const offset = this.getTimeZoneOffset(timezone)
    const utcTime = date.getTime() + date.getTimezoneOffset() * 60 * 1000
    const tzDate = new Date(utcTime + offset * 60 * 60 * 1000)

    const year = tzDate.getFullYear()
    const month = String(tzDate.getMonth() + 1).padStart(2, '0')
    const day = String(tzDate.getDate()).padStart(2, '0')
    const hours = String(tzDate.getHours()).padStart(2, '0')
    const minutes = String(tzDate.getMinutes()).padStart(2, '0')
    const seconds = String(tzDate.getSeconds()).padStart(2, '0')

    return {
      date: `${year}-${month}-${day}`,
      time: `${hours}:${minutes}:${seconds}`
    }
  }

  /**
   * Get all available timezones
   */
  static getAllTimezones(): string[] {
    return TimezoneOffset.getAllTimezones()
  }

  /**
   * Convert time from one timezone to another
   */
  static convertTime(date: Date, fromTimezone: string, toTimezone: string): string {
    const fromOffset = this.getTimeZoneOffset(fromTimezone)
    const toOffset = this.getTimeZoneOffset(toTimezone)
    
    // First convert to UTC
    const utcTime = date.getTime() + date.getTimezoneOffset() * 60 * 1000 - fromOffset * 60 * 60 * 1000
    
    // Then convert to target timezone
    const targetDate = new Date(utcTime + toOffset * 60 * 60 * 1000)

    const hours = String(targetDate.getHours()).padStart(2, '0')
    const minutes = String(targetDate.getMinutes()).padStart(2, '0')
    const seconds = String(targetDate.getSeconds()).padStart(2, '0')

    return `${hours}:${minutes}:${seconds}`
  }

  /**
   * Get formatted timezone name
   */
  static getFormattedName(timezone: string): string {
    const parts = timezone.split('/')
    return parts.length > 1 ? parts.join(' - ') : timezone
  }
}
