
# Employee Management Frontend

React frontend application for managing employees with full CRUD operations.  
The project is structured with clean separation of business logic and UI, making it reusable and React Native–friendly.

## Features
- List employees
- Add new employee
- Edit employee details
- View employee profile
- Delete employee with confirmation
- Search, filter, and sort employees
- Form validation
- Loading and empty states

## Requirements
- Node.js  v22.18.0
- npm 11.6.0
- Git

## Setup Instructions

### 1. Clone the repository

git clone https://github.com/hashnirehana3107/Employee-Management-Frontend.git

### 2. Install dependencies

npm install

- This command installs all required dependencies listed in package.json (including react-icons).

### 3. Start Fake Backend (JSON Server)

npx json-server --watch db.json --port 3001

Backend will run at:
http://localhost:3001/employees

### 4. Start Frontend

Open a new terminal and run:
npm start

Frontend will run at:
http://localhost:3000

### Demo Video
![Demo Video](DemoVideo/Project.mp4)

