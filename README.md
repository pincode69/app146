# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

   Description:

Avialog

Avialog is an equipment (vehicle) management app that helps you track maintenance, repairs, expenses, and reminders — all in one place.
No accounts. No cloud. All data is stored locally on your device.

The app supports multiple types of equipment (passenger cars, airplanes, helicopters, etc.). For each unit, you can manage a task checklist, monthly expenses, technical specifications, and a general overview.

Core Features
Equipment Management

Add one or multiple equipment units

Equipment types: Passenger Car, Airplane, Helicopter, Other

Basic details: brand, model, serial number, year

Technical specifications:
Mileage
Fuel type
Engine capacity
Registration number
Fuel consumption
Engine type

Task Checklist:

- Task title and description
- Start and completion dates
- Priority levels: Low / Medium / High
- Status: To Do / Done
- Notes for each task
- Mark tasks as completed
- Navigate to task details

Expenses Tracking
Add expenses (title, amount, date)
Group expenses by month
Yearly expense bar chart
View expense list for a selected month
Equipment Overview
Brand and model
Current mileage
Mileage update date
Year
Registration
Technical specifications
Settings
Select active equipment
Add new equipment
Distance units: KM / Miles
Volume units: Liters / Gallons
Update mileage (value + date)
Screens
Index

Entry screen with initial checks:
Has Launch screen been shown? (Yes / No)
Is there any equipment added? (Yes / No)

After loading, navigates to:
Launch
Add Equipment
or Checklist
Launch

Welcome screen:
Logo
Tagline: “Take control of your equipment”
Short description (maintenance, repairs, expenses, reminders, no accounts)
“Continue” button
Add Equipment

Two-step equipment creation:
Step 1
Type
Brand
Model
Serial number
Year
Step 2
Mileage
Fuel type
Engine capacity
Registration
Fuel consumption
Engine type
After saving → navigates to Checklist.

Checklist (Tab):
List of tasks for selected equipment
Mark tasks as done
Navigate to task details
Add new task
Task [id]

Task details screen:

- Title
- Description
- Dates
- Priority
- Status
- Notes
- Mark as completed
- Add note

Expenses (Tab):

- Total expenses amount
- Yearly expenses bar chart
- Monthly grouped expense list
- Navigate to selected month expenses
- Add new expense

Expenses [id]:

- List of expenses for selected month
- Name, date, and amount for each entry

Review (Tab)

Overview of selected equipment:

- Brand
- Model
- Mileage
- Mileage update date
- Year
- Registration
- Technical specifications
- Option to update mileage (New Mileage form)

Settings (Tab):

- Select equipment (action sheet)
- “Add Equipment”
- Distance units (KM / Miles)
- Volume units (Liters / Gallons)

Forms (Modals / Separate Screens)

New Task:
Title
Description
Completion date
Priority

New Expense:
Name
Price
Date

New Mileage:
Mileage value
Date
