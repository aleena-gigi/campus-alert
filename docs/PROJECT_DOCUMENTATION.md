# Campus Alert System (School Bell Notification System)

## 1. Project Overview
The **Campus Alert System** is a comprehensive web and mobile-based application designed to enhance student safety and streamline communication between schools and parents. The system automates attendance tracking for special sessions (such as remedial coaching and sports) and sends real-time WhatsApp notifications to parents upon a student's arrival or departure from school premises outside of regular hours.

## 2. System Architecture & Workflow
The system employs a dual-method approach for data entry to ensure flexibility and accuracy:

1.  **Automated RFID Gate:**
    *   Students tap their RFID cards (equipped with QR codes) at the school gate.
    *   The system automatically records the timestamp and captures a verification photo.
2.  **Teacher/Supervisor Web App:**
    *   Teachers or supervisors can manually select students from a list or scan their QR codes using the web application.
    *   This method is used to mark arrival or departure for groups or individual students.

## 3. User Interface (UI) Requirements

### 3.1 Design Philosophy
The UI is designed to be clean, intuitive, and mobile-responsive, ensuring ease of use for teachers and administrators on various devices.

### 3.2 Color Theme & Typography
The application uses a custom color palette defined in the Tailwind configuration to support both Light and Dark modes, ensuring accessibility and visual comfort.

*   **Typography:** Clean Sans-serif (e.g., Roboto, Inter).

#### Color Palette (Tailwind Config)

| Semantic Role | Light Mode Color | Dark Mode Color | Description |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | `navy-900` (#1E3A8A) | `navy-900` (#1E3A8A) | Used for headers, branding, and primary emphasis. |
| **Background** | `background-light` (#F8FAFC) | `background-dark` (#0F172A) | Main application background. |
| **Surface** | `surface-light` (#FFFFFF) | `surface-dark` (#1E293B) | Cards, modals, and content containers. |
| **Text Primary** | `text-primary-light` (#0F172A) | `text-primary-dark` (#F1F5F9) | Main content text. |
| **Text Secondary** | `text-secondary-light` (#64748B) | `text-secondary-dark` (#94A3B8) | Subtitles, hints, and secondary information. |
| **Action (Success)** | `success` (#22C55E) | `success` (#22C55E) | Primary buttons, success states (e.g., "Mark Arrival"). |
| **Action (Danger)** | `danger` (#EF4444) | `danger` (#EF4444) | Negative actions, delete buttons, error states. |

## 4. Menu & Navigation
The application features a main menu with the following specific items:

### 1. Log Book (History)
*   **Function:** Displays a chronological history of messages sent by the logged-in teacher/user.
*   **Purpose:** Allows teachers to review past actions and verify notifications.

### 2. Notification Mode Settings
*   **Function:** Toggles the system between "Notify Arrival" and "Notify Departure" modes.
*   **Auto-Switch Logic:**
    *   **Before 10:00 AM:** Default setting is **"Notify Arrival"**.
    *   **After 10:00 AM:** Default setting switches to **"Notify Departure"**.
*   **Manual Override:** Users can manually change this setting via the menu.
*   **Persistence:** Manual overrides persist for the current session until the user logs out or changes it again.
*   **System Time Check:** On app launch or refresh:
    *   IF Time < 10:00 AM → Set State = `ARRIVAL_MODE`
    *   IF Time >= 10:00 AM → Set State = `DEPARTURE_MODE`

### 3. Subscription Status
*   **Function:** Displays the remaining balance of the school's SMS/WhatsApp subscription.
*   **Format:** "Balance Amount: ₹XXX" or "Messages Left: XXX".
*   **Backend:** Queries the SMS/WhatsApp gateway API to fetch real-time credit/message counts.

## 5. Notification System (WhatsApp Integration)

*   **Trigger:** Clicking the Primary Action Button on the main screen.
*   **Recipient:** Registered parent mobile number associated with the student.
*   **Media:** The system attaches a verification photo (captured via Gate camera or File Reference).

### Message Templates

**Departure Notification:**
> "Hi, Your child [Name] left school at [Time]. Photo verified."

**Arrival Notification:**
> "Hi, Your child [Name] has arrived at school at [Time]. Photo verified."

## 6. Data Model (Key Entities)

| Entity | Fields | Notes |
| :--- | :--- | :--- |
| **Student** | `id`, `name`, `parent_phone`, `rfid_tag_id` | Core profile information. |
| **NotificationLog** | `id`, `teacher_id`, `student_id`, `type` (Arrival/Departure), `timestamp`, `status` | Populates the "Log Book" history. |
| **SchoolSettings** | `id`, `subscription_balance`, `msg_credits` | Populates "Subscription Status". |
