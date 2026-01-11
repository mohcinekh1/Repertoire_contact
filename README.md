# Repertoire Contact Application

A full-stack mobile application for managing contacts and their relationships, built with React Native (Expo), Node.js (Express), and Neo4j.

## Features

- **Contact Management**: Create, read, update, and delete contacts.
- **Relationship Tracking**: Define relationships between contacts (Friends, Works With, Family).
- **History Tracking**: Automatically keeps a history of past relationships (e.g., `WAS_FRIEND_OF`) when they are removed.
- **Graph Database**: Uses Neo4j to efficiently manage and query complex relationships.
- **Native Integration**: (Optional) Import contacts from the device's address book.
- **Clean UI**: Modern and responsive user interface.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
- [Neo4j Desktop](https://neo4j.com/download/) or access to a Neo4j AuraDB instance.
- [Expo Go](https://expo.dev/client) app on your iOS or Android device (for testing).

---

## Backend Setup (`backend_repertoire`)

1.  **Navigate to the backend directory:**
    ```bash
    cd backend_repertoire
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Configuration:**
    Create a `.env` file in the `backend_repertoire` directory with your Neo4j credentials:
    ```env
    PORT=3000
    NEO4J_URI=bolt://localhost:7687
    NEO4J_USER=neo4j
    NEO4J_PASSWORD=your_password
    ```

4.  **Seed the Database (Optional):**
    To populate the database with initial dummy data:
    ```bash
    npm run seed
    ```

5.  **Run the Server:**
    Start the development server:
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:3000`.

---

## Frontend Setup (`frontend_repertoire`)

1.  **Navigate to the frontend directory:**
    Open a new terminal window and run:
    ```bash
    cd frontend_repertoire
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure API URL:**
    Open `src/services/api.js` and ensure the `API_URL` points to your backend's IP address (not localhost, if testing on a real device):
    ```javascript
    // src/services/api.js
    const API_URL = 'http://<YOUR_LOCAL_IP>:3000'; 
    ```
    *Note: Validated IP examples include `192.168.x.x`. `localhost` works only if using an Android Emulator with `adb reverse`.*

4.  **Run the Application:**
    Start the Expo Metro Bundler:
    ```bash
    npm start
    ```

5.  **Launch on Device:**
    - Scan the QR code with the **Expo Go** app (Android) or Camera app (iOS).
    - Or press `a` to run on an Android Emulator.
    - Or press `i` to run on an iOS Simulator.

## Project Structure

- **`backend_repertoire/`**: Node.js/TypeScript Express server.
    - `src/api/`: Controllers, Routes, Validators.
    - `src/core/`: Application business logic (Use Cases, Entities).
    - `src/infra/`: Infrastructure (Database, Repositories).
- **`frontend_repertoire/`**: React Native Expo app.
    - `src/screens/`: Application screens (ContactsList, Details, Add/Edit).
    - `src/context/`: State management (ContactsContext).
    - `src/services/`: API communication.

## Troubleshooting

- **Network Error**: Ensure your phone/emulator and computer are on the same Wi-Fi network. Check that the IP address in `frontend_repertoire/src/services/api.js` is correct.
- **Neo4j Connection**: Verify that your Neo4j database is running and the credentials in `.env` are correct.
