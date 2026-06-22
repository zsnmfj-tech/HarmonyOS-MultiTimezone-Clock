# HarmonyOS Multi-Timezone Digital Clock

🕐 A beautiful and functional world clock application for HarmonyOS NEXT displaying current time across multiple time zones.

## 📋 Features

✨ **Multi-Timezone Support**
- Display time in multiple time zones simultaneously
- Pre-configured popular time zones: UTC, Shanghai, New York, London
- Support for 26+ major time zones worldwide
- Easy timezone conversion and management

⏰ **Real-time Updates**
- Auto-updates every second
- Accurate UTC offset calculations
- Live clock display

🎨 **Beautiful UI**
- Modern HarmonyOS design language
- Responsive layout for phones and tablets
- Clean card-based time zone display
- Easy-to-read large time format

➕ **Extensible**
- Add/remove time zones dynamically
- Easy to customize timezone list
- Modular code structure

## 📁 Project Structure

```
HarmonyOS-MultiTimezone-Clock/
├── entry/
│   └── src/
│       └── main/
│           ├── ets/
│           │   ├── pages/
│           │   │   └── Index.ets              # Main clock UI page
│           │   ├── common/
│           │   │   ├── TimeUtils.ts          # DateTime and timezone offset utilities
│           │   │   └── TimeZoneManager.ts    # Timezone conversion logic
│           │   └── entryability/
│           │       └── EntryAbility.ts       # App entry point
│           └── resources/
│               └── base/
│                   ├── element/
│                   │   ├── color.json        # Color scheme resources
│                   │   └── string.json       # String resources
│                   └── profile/
│                       └── main_pages.json   # Main page configuration
├── build-profile.json5                       # Build configuration
├── oh-package.json5                          # Package metadata
└── README.md                                 # This file
```

## 🚀 Getting Started

### Prerequisites
- HarmonyOS NEXT SDK (API 12+)
- DevEco Studio
- Node.js and npm (for dependencies)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/zsnmfj-tech/HarmonyOS-MultiTimezone-Clock.git
   cd HarmonyOS-MultiTimezone-Clock
   ```

2. **Open in DevEco Studio**
   - Launch DevEco Studio
   - Select "Open" and choose the project folder
   - Wait for the project to sync

3. **Install dependencies**
   ```bash
   ohpm install
   ```

4. **Build the project**
   ```bash
   ohpm run build
   ```

5. **Run on device/emulator**
   - Connect a HarmonyOS device or start an emulator
   - Click "Run" in DevEco Studio or use:
     ```bash
     ohpm run start
     ```

## 🔧 Configuration

### Adding New Time Zones

Edit `entry/src/main/ets/common/TimeUtils.ts` and add to the `TIMEZONES` map:

```typescript
['Your/Timezone', offset_hours]
```

Example:
```typescript
['Asia/Bangkok', 7],
['Europe/Berlin', 1],
```

### Customizing Default Time Zones

Edit `entry/src/main/ets/pages/Index.ets`:

```typescript
@State selectedTimezones: Array<string> = [
  'UTC',
  'Asia/Shanghai',
  'America/New_York',
  'Europe/London'
]
```

## 📚 Usage

### Main Components

**Index.ets**
- Main UI component with clock display
- TimeZone card rendering
- Timer management

**TimeUtils.ts**
- `DateTime` class: Time formatting and manipulation
- `TimezoneOffset` class: Timezone offset data and retrieval

**TimeZoneManager.ts**
- Time conversion between timezones
- UTC offset calculation
- Full datetime formatting in specific timezone

## 🎯 Key Functions

### TimeZoneManager

```typescript
// Get timezone offset
const offset = TimeZoneManager.getTimeZoneOffset('Asia/Shanghai');

// Get current time in specific timezone
const time = TimeZoneManager.getTimeInZone(new Date(), 'America/New_York');

// Get all available timezones
const zones = TimeZoneManager.getAllTimezones();

// Convert time between timezones
const converted = TimeZoneManager.convertTime(
  new Date(),
  'Asia/Shanghai',
  'America/Los_Angeles'
);
```

## 🌍 Supported Time Zones

- **UTC/GMT**: UTC, GMT
- **Asia**: Shanghai, Hong Kong, Tokyo, Bangkok, Singapore, Dubai, Kolkata
- **Europe**: London, Paris, Berlin, Moscow
- **Americas**: New York, Chicago, Denver, Los Angeles, Anchorage, Honolulu, São Paulo, Buenos Aires
- **Pacific**: Sydney, Melbourne, Brisbane, Auckland

## 📱 UI Highlights

- **Large Time Display**: 48pt bold time in primary color
- **Timezone Cards**: 80px height cards with timezone name and UTC offset
- **Responsive Layout**: Adapts to phone and tablet screens
- **Color Scheme**: Light background with blue accent color
- **Real-time Updates**: Refreshes every second

## 🔄 Auto-Update Mechanism

The app uses a timer that:
1. Updates every 1000ms (1 second)
2. Recalculates time for all configured timezones
3. Re-renders the UI with new time values
4. Cleans up timer on app destroy

## 🛠️ Development

### Building
```bash
ohpm run build
```

### Running Tests
```bash
ohpm run test
```

### Code Style
- ArkTS/TypeScript ESLint rules
- Consistent naming conventions
- Proper error handling

## 📝 File Descriptions

| File | Purpose |
|------|----------|
| `Index.ets` | Main UI page with clock and timezone cards |
| `TimeUtils.ts` | DateTime formatting and timezone offset utilities |
| `TimeZoneManager.ts` | Timezone conversion and calculation logic |
| `EntryAbility.ts` | Application entry point and lifecycle |
| `color.json` | Color scheme and theming |
| `string.json` | UI text and labels |
| `module.json5` | Module configuration and permissions |

## 🐛 Troubleshooting

**Time not updating:**
- Ensure the timer is started in `aboutToAppear()`
- Check device time settings

**Wrong timezone offset:**
- Verify timezone name in `TimeUtils.ts` TIMEZONES map
- Check DST (Daylight Saving Time) handling

**UI not responsive:**
- Ensure `@State` decorators are properly applied
- Check screen size and responsive layout

## 📄 License

Apache License 2.0 - See LICENSE file for details

## 👨‍💻 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For issues and questions:
- Open an [Issue](https://github.com/zsnmfj-tech/HarmonyOS-MultiTimezone-Clock/issues)
- Check existing discussions and FAQs

## 🔗 Related Resources

- [HarmonyOS Documentation](https://developer.harmonyos.com/)
- [ArkTS Guide](https://developer.harmonyos.com/cn/docs/documentation/doc-guides/arkts-guide-0000001505672972)
- [DevEco Studio](https://developer.harmonyos.com/cn/develop/deveco-studio)

---

**Made with ❤️ for HarmonyOS developers**
