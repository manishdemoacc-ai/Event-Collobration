# Real-Time Event Collaboration Portal

A fully functional web application for creating events, inviting participants, collaborating in real time, and managing event-related activities.

## Features

### ✅ User Authentication System
- User registration with unique username validation
- Secure login and logout functionality
- Session persistence
- Profile management with bio and avatar

### ✅ Dashboard
- Welcome message with personalized greeting
- Display of upcoming events
- Recent collaboration activity
- Event statistics (total events, upcoming events, created events)
- Quick action buttons for creating or viewing events

### ✅ Event Management
- Create new events with title, description, date, time, and location
- Edit existing events (creator only)
- Delete events (creator only)
- Invite participants by username
- View all event participants
- Real-time active user indicators

### ✅ Collaboration Workspace
- Shared notes that all participants can edit
- Resource management (add links and documents)
- Real-time synchronization of changes
- Save functionality for notes

### ✅ Real-Time Chat System
- Send and receive messages instantly
- Chronological message display
- Sender name and timestamp for each message
- Message history persistence
- Auto-scroll to latest messages

### ✅ Notification System
- Event invitation notifications
- Event update notifications
- New message notifications
- Unread notification counter
- Notification panel with mark as read functionality

### ✅ Theme System
- Light and dark mode toggle
- Smooth theme transitions
- User preference persistence
- Global theme application

### ✅ Modern UI Design
- Glassmorphism navigation bar
- Rounded cards with soft shadows
- Gradient backgrounds and buttons
- Smooth hover animations
- Fully responsive for desktop, tablet, and mobile

## Demo Accounts

The application includes pre-configured demo accounts for testing:

**Account 1:**
- Email: alice@demo.com
- Password: demo123

**Account 2:**
- Email: bob@demo.com
- Password: demo123

**Account 3:**
- Email: charlie@demo.com
- Password: demo123

You can also create your own account using the registration form.

## How to Use

1. **Login or Register**
   - Use a demo account or create your own
   - Usernames must be unique

2. **Dashboard**
   - View your events and statistics
   - Click "Create Event" to start a new event
   - Click on any event card to view details

3. **Create an Event**
   - Fill in event details (title, description, date, time, location)
   - Click "Create Event" to save

4. **Manage Events**
   - As creator: Edit or delete events
   - Invite participants by username
   - View active users in the event

5. **Collaborate**
   - Use the Workspace tab to add shared notes
   - Add resources (links, documents) for all participants
   - Save your changes

6. **Chat**
   - Use the Chat tab to communicate with participants
   - Messages are sent instantly
   - All participants receive notifications

7. **Notifications**
   - Click the bell icon in the navbar
   - View all invitations, updates, and messages
   - Click on a notification to navigate to the event

8. **Profile**
   - Click your avatar in the navbar
   - Update your username and bio
   - View account statistics

9. **Theme Toggle**
   - Click the sun/moon icon to switch between light and dark mode
   - Your preference is automatically saved

## Technical Features

- **React 18** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Context API** for state management
- **LocalStorage** for data persistence
- **Real-time updates** simulation
- **Responsive design** for all screen sizes

## Data Persistence

All data is stored in the browser's localStorage:
- User accounts and profiles
- Events and participants
- Messages and chat history
- Notifications
- Theme preferences

Data persists across page refreshes and sessions.

## Navigation

- **/** - Login page
- **/register** - Registration page
- **/dashboard** - User dashboard (protected)
- **/event/:id** - Event detail page (protected)
- **/profile** - User profile page (protected)

## Notes

- This is a frontend-only implementation
- Data is stored locally in your browser
- For production use, connect to a real backend API
- Real-time features are simulated with instant local updates
