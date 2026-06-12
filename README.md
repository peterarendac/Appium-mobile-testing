# TASK 3: Appium Mobile Automation Testing

This project demonstrates mobile test automation using Appium, WebdriverIO and TypeScript on an Android emulator.

## Technologies Used

* Appium 2
* Appium Inspector
* WebdriverIO
* TypeScript
* Android Emulator
* UiAutomator2 Driver

## Test Scenario

The project contains automated tests for an Android Calculator application.

Implemented test coverage includes:

* Application launch
* Mobile element identification
* User interaction with calculator buttons
* Arithmetic operation validation
* Result verification using assertions

## Project Structure

```text
test/
 └── specs/
     └── calculator.e2e.ts

wdio.conf.ts
package.json
tsconfig.json
```

## Installation

Install project dependencies:

```bash
npm install
```

## Start Android Emulator

```bash
emulator -avd Medium_Phone
```

## Start Appium Server

```bash
appium
```

## Run Tests

```bash
npx wdio run wdio.conf.ts
```

## Purpose

This project was created as part of learning mobile test automation and demonstrates the ability to:

* Configure Appium and WebdriverIO
* Work with Appium Inspector for element identification
* Execute automated mobile tests
* Work with Android emulators
* Use TypeScript for test automation
* Validate application behavior through automated assertions
