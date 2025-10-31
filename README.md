# Task Manager App

A modern, responsive task management application built with React Native and Expo. Features include task creation, priority levels, filtering, dark mode, and persistent storage.

## Table of Contents

- [Features](#features)
- [Setup Instructions](#setup-instructions)
- [Running the Project](#running-the-project)
- [Dependencies](#dependencies)
- [Configuration](#configuration)
- [State Management](#state-management)
- [Architecture Decisions](#architecture-decisions)
- [Known Issues](#known-issues)
- [Project Structure](#project-structure)

## Features

- ✅ Create, edit, and delete tasks
- 🎯 Priority levels (High, Medium, Low)
- 🔍 Filter tasks by status (All, Pending, Completed) and priority
- 🌓 Dark mode support
- 💾 Persistent storage with AsyncStorage
- 📱 Responsive design for small devices
- 🎨 Professional UI with custom components and SVG icons
- ✨ Smooth animations with LayoutAnimation

## Setup Instructions

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager
- **Expo CLI** (install globally: `npm install -g expo-cli`)
- For iOS development: **Xcode** (macOS only)
- For Android development: **Android Studio** and **Android SDK**

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cashea-challenge-dalmiro
```

2. Install dependencies:
```bash
npm install
```

3. Start the Expo development server:
```bash
npm start
```

## Running the Project

### iOS

**Option 1: Using Expo Go App**
- Install [Expo Go](https://apps.apple.com/app/expo-go/id982107779) from the App Store
- Scan the QR code displayed in the terminal or browser

**Option 2: Using iOS Simulator**
- Press `i` in the Expo CLI terminal, or run:
```bash
npm run ios
```
- Note: Requires macOS with Xcode installed

### Android

**Option 1: Using Expo Go App**
- Install [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) from Google Play Store
- Scan the QR code displayed in the terminal or browser

**Option 2: Using Android Emulator**
- Ensure Android Studio is installed and an emulator is running
- Press `a` in the Expo CLI terminal, or run:
```bash
npm run android
```

### Web

Run the project in a web browser:
```bash
npm run web
```

## Dependencies

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `expo` | ~54.0.20 | Framework for React Native development |
| `react` | 19.1.0 | UI library |
| `react-native` | 0.81.5 | Mobile framework |
| `zustand` | ^5.0.8 | State management |

### Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@react-native-async-storage/async-storage` | 2.2.0 | Persistent local storage |
| `react-native-safe-area-context` | ^5.6.2 | Safe area handling for different devices |
| `react-native-svg` | ^15.14.0 | SVG icon support |
| `expo-status-bar` | ~3.0.8 | Status bar styling |

## Configuration

### Expo Configuration

The app uses Expo's New Architecture (`newArchEnabled: true` in `app.json`). This enables:
- Improved performance
- Better compatibility with modern React Native features

### Responsive Design

The app includes a responsive configuration system located at `src/utils/responsive.js`:
- **Breakpoints**: Small (< 375px), Medium (375-414px), Large (> 768px)
- Automatic scaling of fonts, padding, and sizes for small devices
- Customizable multipliers for responsive adjustments

### Platform-Specific Fonts

The app uses platform-optimized fonts:
- **iOS**: SF Pro Text/Display
- **Android**: Roboto
- Automatically selected via `Platform.select()` in `src/styles/theme.js`

## State Management

### Zustand

This project uses [Zustand](https://github.com/pmndrs/zustand) for state management.

#### Why Zustand?

1. **Lightweight**: Minimal boilerplate compared to Redux
2. **Simple API**: Easy to learn and use
3. **Performance**: Built on React hooks, avoiding unnecessary re-renders
4. **TypeScript Support**: Excellent type inference (future-proof)
5. **Flexible**: Supports async actions, middleware, and devtools
6. **No Provider Required**: Can be used without wrapping the app

#### Store Structure

The `taskStore` manages:
- **Tasks**: Array of task objects with id, text, priority, completed status, and createdAt
- **Filters**: Status filter (All/Pending/Completed) and priority filter
- **UI State**: Loading state and dark mode preference
- **Actions**: CRUD operations for tasks, filter management, and theme toggling

#### Persistence

Tasks are automatically persisted to AsyncStorage after every modification (add, update, delete, toggle). The store initializes by loading saved tasks on app startup.

## Architecture Decisions

### Component Organization

- **`src/components/tasks/`**: Task-specific components (TaskInput, TaskList, TaskItem, FilterBar, TaskCounter)
- **`src/components/common/`**: Reusable UI components (Button, InputText)
- **`src/utils/`**: Utility functions (responsive config, storage, SVG icons)
- **`src/store/`**: Zustand store configuration
- **`src/styles/`**: Theme configuration with light/dark mode support
- **`src/constants/`**: App-wide constants (priority definitions)

### Custom Components

The app uses custom `Button` and `InputText` components for:
- **Consistency**: Uniform styling and behavior across the app
- **Maintainability**: Single source of truth for component styles
- **Theme Support**: Automatic dark mode integration

### SVG Icons

All icons are SVG-based (`react-native-svg`) instead of emoji or icon fonts:
- **Scalability**: Vector graphics that scale perfectly
- **Customization**: Easy to change colors based on theme
- **Professional Look**: Clean, consistent iconography
- **Lightweight**: No font dependencies

### Responsive Design Approach

- **Breakpoint-based**: Uses screen width to determine device size
- **Utility Functions**: Centralized responsive utilities for maintainability
- **Progressive Enhancement**: Base styles with responsive adjustments
- **Multiplier-based**: Consistent scaling ratios (0.75 for padding, 0.875 for fonts)

## Known Issues

1. **New Architecture Warning**: The warning about `setLayoutAnimationEnabledExperimental` being a no-op in the New Architecture has been addressed by removing the deprecated code. Layout animations still work via `LayoutAnimation` API.

2. **Storage Limitation**: AsyncStorage has size limits (typically 6MB on iOS, 10MB on Android). For production, consider implementing pagination or migration to a more robust storage solution for large datasets.

3. **No Backend**: The app is client-side only. Tasks are stored locally and won't sync across devices. For production, integrate with a backend API.

## Trade-offs and Assumptions

### Trade-offs

1. **Simplicity over Features**: Chose a simple, focused UI over complex features (drag-and-drop, categories, tags) to ensure a polished, professional result within time constraints.

2. **Local Storage Only**: No backend integration assumed. Tasks persist only on the device. This keeps the app simple and allows for offline use.

3. **Zustand over Context API**: While React Context is built-in, Zustand was chosen for better performance with frequent state updates (task operations) and to avoid prop drilling.

4. **Responsive via Dimensions**: Using `Dimensions.get('window')` at module load time means it won't update on device rotation. This is acceptable for a primarily portrait app.

5. **Custom Components over Third-party**: Built custom Button and InputText components instead of using libraries like React Native Paper for:
   - Full control over styling
   - Reduced bundle size
   - Better alignment with design requirements

### Assumptions

1. **Single User**: App assumes single-user, single-device usage (no multi-user or sync requirements).

2. **Modern Devices**: Responsive design targets devices with width ≥ 320px (very small phones). Smaller devices may have layout issues.

3. **Expo Managed Workflow**: Assumes using Expo's managed workflow. Ejection to bare workflow would require additional native configuration.

4. **English Language**: UI text is in English. No internationalization (i18n) implemented.

5. **Portrait Orientation**: App is optimized for portrait mode. Landscape may require additional responsive adjustments.

## Project Structure

```
cashea-challenge-dalmiro/
├── App.js                      # Root component
├── app.json                    # Expo configuration
├── package.json               # Dependencies
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.js      # Custom button component
│   │   │   └── InputText.js    # Custom input component
│   │   └── tasks/
│   │       ├── TaskInput.js    # Task creation form
│   │       ├── TaskList.js     # Task list container
│   │       ├── TaskItem.js     # Individual task item
│   │       ├── FilterBar.js    # Filter controls
│   │       └── TaskCounter.js  # Pending tasks counter
│   ├── constants/
│   │   └── priorities.js      # Priority constants
│   ├── store/
│   │   └── taskStore.js       # Zustand store
│   ├── styles/
│   │   └── theme.js           # Theme configuration
│   └── utils/
│       ├── responsive.js       # Responsive utilities
│       ├── storage.js          # AsyncStorage helpers
│       └── SVGLibrary.js      # SVG icon components
└── assets/                     # Images and icons
```

## Development Notes

### Adding New Features

- **New Components**: Place in `src/components/` (common or tasks subfolder as appropriate)
- **State Updates**: Modify `src/store/taskStore.js` for new state or actions
- **Styling**: Add theme colors to `src/styles/theme.js`, use responsive utilities from `src/utils/responsive.js`
- **Icons**: Add new SVG components to `src/utils/SVGLibrary.js`

### Code Style

- Functional components with hooks
- ES6+ syntax
- Consistent naming: PascalCase for components, camelCase for functions/variables
- Inline styles combined with StyleSheet for dynamic values
- Theme-aware components using the centralized theme system

## License

Private project - All rights reserved

