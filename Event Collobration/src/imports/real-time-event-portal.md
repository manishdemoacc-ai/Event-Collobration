Create a fully functional Real-Time Event Collaboration Portal web application that allows users to create events, invite participants, collaborate in real time, communicate through chat, and manage event-related tasks. The application must be interactive, production-like, and not a static UI prototype.

All buttons, forms, and navigation elements must work properly. Users must be able to create accounts, login, logout, edit their profiles, create and update events, and collaborate in real time. Any changes made by users must update instantly and remain saved even after page refresh.

Core Functional Requirements

The system must include the following core capabilities:

• User registration and authentication
• Secure login and logout functionality
• Username creation with uniqueness validation
• Profile editing and user information updates
• Event creation and management
• Real-time collaboration between event participants
• Live chat messaging system
• Notification system for updates and invitations
• Persistent storage of all user actions
• Custom dark and light theme toggle that works globally

All interactions must work seamlessly and update in real time where required.

User Authentication System

Implement a complete authentication system.

Users must be able to:

• Register a new account
• Create a unique username
• Provide email and password
• Login using credentials
• Logout securely
• Maintain session authentication

Additional requirements:

• Usernames must be unique
• Password validation must exist
• Login must redirect to dashboard after success
• Invalid login attempts must show error messages
• User sessions must persist until logout

User accounts must be stored in the database.

Dashboard

After login, users must be redirected to a personal dashboard that acts as the main control center.

The dashboard should display:

• Welcome message with username
• Upcoming events the user is part of
• Recent collaboration activity
• Notifications for invitations or updates
• Quick action buttons for creating or joining events

The dashboard must update dynamically based on user data.

Event Creation and Management Module

Users must be able to manage events.

Functions include:

• Create new event
• Add event title
• Add event description
• Set event date and time
• Add event location or meeting link
• Invite participants by username or email
• Edit event details
• Delete event

Event updates must automatically update the database and reflect immediately in the UI.

Real-Time Collaboration Workspace

Each event must include a collaboration workspace.

Participants in an event must be able to:

• View event details
• Add shared notes
• Edit collaborative content
• Upload resources or files
• View updates made by other participants in real time
• See which participants are currently active

Real-time synchronization must occur without page refresh.

Real-Time Chat System

Each event must include a chat interface.

Chat features include:

• Send messages instantly
• Display messages in chronological order
• Show sender username
• Display timestamps
• Maintain message history

Messages must appear in real time for all participants.

Notification System

Users must receive notifications for:

• Event invitations
• Event updates
• New chat messages
• Collaboration activity

Notifications should appear:

• On the dashboard
• In a notification panel
• As a badge indicator in the navbar

User Profile Management

Users must be able to manage their profile.

Profile features include:

• Change username
• Update personal information
• Upload profile picture
• Save profile changes

All changes must be saved in the database and reflected immediately.

Theme System (Dark and Light Mode)

Implement a fully functional custom theme system.

Features must include:

• Dark mode
• Light mode
• Theme toggle switch
• Theme preference saved for each user
• Smooth UI transitions when switching themes

Theme must apply globally across all pages.

User Interface Design Requirements

The interface must follow a modern professional design style.

Design guidelines:

• Glassmorphism translucent navigation bar
• Rounded cards with soft shadows
• Clean minimal layout
• Smooth hover animations
• Responsive grid layouts
• Consistent spacing and typography

The website must be fully responsive for:

• Desktop
• Tablet
• Mobile devices

Frontend Technologies

Build the frontend using modern technologies:

• React.js
• Vite build tool
• Tailwind CSS for styling
• React Router for page navigation
• Reusable UI components

Components should include:

• Navbar
• Event cards
• Chat panel
• Collaboration workspace
• Notification panel
• Profile cards

Backend Technologies

Implement a backend system responsible for managing data and real-time communication.

Recommended backend stack:

• Node.js
• Express.js
• MongoDB database
• Socket.io for real-time communication

Backend responsibilities include:

• User authentication
• Event management
• Chat messaging
• Collaboration updates
• Notifications

Database Design

Database must store:

Users collection
• username
• email
• password
• profile information
• theme preference

Events collection
• event title
• description
• date and time
• creator
• participants

Messages collection
• sender
• event ID
• message content
• timestamp

Collaboration content collection
• event ID
• notes
• resources

Data Persistence

All user actions must persist in the database.

This includes:

• User accounts
• Profile changes
• Events
• Messages
• Collaboration updates

Data must remain intact after page refresh or logout.

Performance Requirements

The system must provide:

• Fast page loading
• Smooth transitions and animations
• Efficient database queries
• Real-time updates with minimal latency

Final Goal

Create a professional-grade Real-Time Event Collaboration Portal that allows users to organize events, collaborate with participants, communicate in real time, and manage event activities efficiently.

The final application must look modern, interactive, and fully functional so it can be demonstrated as a complete final-year project with working features and real-time collaboration capabilities.