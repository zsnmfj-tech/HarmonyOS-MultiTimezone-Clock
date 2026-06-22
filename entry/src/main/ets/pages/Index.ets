import { DateTime } from '../common/TimeUtils'
import { TimeZoneManager } from '../common/TimeZoneManager'

@Entry
@Component
struct Index {
  @State currentTime: DateTime = new DateTime()
  @State timeZones: Array<{name: string, offset: number, time: string}> = []
  @State selectedTimezones: Array<string> = ['UTC', 'Asia/Shanghai', 'America/New_York', 'Europe/London']
  private timer: number = -1

  aboutToAppear() {
    this.initializeTimeZones()
    this.updateTime()
    this.startTimer()
  }

  aboutToDisappear() {
    if (this.timer !== -1) {
      clearInterval(this.timer)
    }
  }

  private initializeTimeZones() {
    this.selectedTimezones.forEach(tz => {
      const offset = TimeZoneManager.getTimeZoneOffset(tz)
      this.timeZones.push({
        name: tz,
        offset: offset,
        time: ''
      })
    })
  }

  private updateTime() {
    const now = new Date()
    this.currentTime = new DateTime(now)

    this.timeZones.forEach((tz, index) => {
      const time = TimeZoneManager.getTimeInZone(now, tz.name)
      this.timeZones[index].time = time
    })
  }

  private startTimer() {
    this.timer = setInterval(() => {
      this.updateTime()
    }, 1000)
  }

  build() {
    Column() {
      // Header
      Text('World Clock')
        .fontSize(28)
        .fontWeight(FontWeight.Bold)
        .textAlign(TextAlign.Center)
        .margin({ top: 20, bottom: 20 })
        .width('90%')

      // Local Time Display
      Column() {
        Text('Local Time')
          .fontSize(14)
          .fontColor(Color.Grey)
          .margin({ bottom: 8 })

        Text(this.currentTime.format('HH:mm:ss'))
          .fontSize(48)
          .fontWeight(FontWeight.Bold)
          .textAlign(TextAlign.Center)
          .fontColor($r('app.color.primary_blue'))

        Text(this.currentTime.format('YYYY-MM-DD'))
          .fontSize(14)
          .fontColor(Color.Grey)
          .margin({ top: 8 })
      }
      .width('90%')
      .padding(20)
      .backgroundColor($r('app.color.background_light'))
      .borderRadius(12)
      .margin({ bottom: 20 })

      // Time Zones List
      Text('Other Time Zones')
        .fontSize(18)
        .fontWeight(FontWeight.Bold)
        .margin({ bottom: 12 })
        .width('90%')

      List({ space: 12 }) {
        ForEach(this.timeZones, (item: {name: string, offset: number, time: string}, index: number) => {
          ListItem() {
            this.TimeZoneCard(item)
          }
        }, (item: {name: string, offset: number, time: string}) => item.name)
      }
      .width('90%')
      .layoutWeight(1)

      Divider()
        .width('100%')
        .margin({ top: 10, bottom: 10 })

      // Add More Zones Button
      Button('+ Add Time Zone')
        .width('90%')
        .height(50)
        .fontSize(16)
        .margin({ bottom: 20 })
        .onClick(() => {
          this.showAddTimeZoneDialog()
        })
    }
    .height('100%')
    .width('100%')
    .backgroundColor(Color.White)
    .padding({ top: 10, bottom: 10 })
    .alignItems(HorizontalAlign.Center)
  }

  @Builder TimeZoneCard(item: {name: string, offset: number, time: string}) {
    Row() {
      Column({ space: 4 }) {
        Text(item.name)
          .fontSize(14)
          .fontWeight(FontWeight.Medium)

        Text(`UTC ${item.offset >= 0 ? '+' : ''}${item.offset}`)
          .fontSize(12)
          .fontColor(Color.Grey)
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)

      Column() {
        Text(item.time)
          .fontSize(24)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.primary_blue'))
      }
    }
    .width('100%')
    .height(80)
    .padding(12)
    .backgroundColor($r('app.color.background_light'))
    .borderRadius(8)
    .borderWidth(1)
    .borderColor($r('app.color.border_color'))
  }

  private showAddTimeZoneDialog() {
    AlertDialog.show({
      title: 'Add Time Zone',
      message: 'Select a time zone to add',
      primaryButton: {
        value: 'Cancel',
        action: () => {}
      }
    })
  }
}
