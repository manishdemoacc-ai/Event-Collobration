import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  creatorId: string;
  creatorName: string;
  participants: string[];
  notes: string;
  resources: { name: string; url: string }[];
  activeUsers: string[];
}

export interface Message {
  id: string;
  eventId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'invitation' | 'update' | 'message';
  eventId?: string;
  eventTitle?: string;
  message: string;
  read: boolean;
  timestamp: string;
}

interface DataContextType {
  events: Event[];
  messages: Message[];
  notifications: Notification[];
  createEvent: (event: Omit<Event, 'id' | 'creatorId' | 'creatorName' | 'participants' | 'activeUsers'>) => string;
  updateEvent: (eventId: string, updates: Partial<Event>) => void;
  deleteEvent: (eventId: string) => void;
  inviteParticipant: (eventId: string, username: string) => boolean;
  updateNotes: (eventId: string, notes: string) => void;
  addResource: (eventId: string, resource: { name: string; url: string }) => void;
  sendMessage: (eventId: string, content: string) => void;
  getEventMessages: (eventId: string) => Message[];
  getUserNotifications: () => Notification[];
  markNotificationAsRead: (notificationId: string) => void;
  joinEvent: (eventId: string) => void;
  leaveEvent: (eventId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initialize demo data on first load
const initializeDemoData = () => {
  const hasInitialized = localStorage.getItem('demoDataInitialized');
  
  if (!hasInitialized) {
    // Create demo users
    const demoUsers = [
      { id: '1', username: 'alice', email: 'alice@demo.com', password: 'demo123', theme: 'light' },
      { id: '2', username: 'bob', email: 'bob@demo.com', password: 'demo123', theme: 'dark' },
      { id: '3', username: 'charlie', email: 'charlie@demo.com', password: 'demo123', theme: 'light' },
    ];
    
    localStorage.setItem('users', JSON.stringify(demoUsers));
    localStorage.setItem('demoDataInitialized', 'true');
  }
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Initialize demo data
  useEffect(() => {
    initializeDemoData();
  }, []);

  // Load data from localStorage
  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    const storedMessages = localStorage.getItem('messages');
    const storedNotifications = localStorage.getItem('notifications');

    if (storedEvents) setEvents(JSON.parse(storedEvents));
    if (storedMessages) setMessages(JSON.parse(storedMessages));
    if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  const createEvent = (eventData: Omit<Event, 'id' | 'creatorId' | 'creatorName' | 'participants' | 'activeUsers'>): string => {
    if (!user) return '';

    const newEvent: Event = {
      ...eventData,
      id: Date.now().toString(),
      creatorId: user.id,
      creatorName: user.username,
      participants: [user.username],
      notes: '',
      resources: [],
      activeUsers: [],
    };

    setEvents((prev) => [...prev, newEvent]);
    return newEvent.id;
  };

  const updateEvent = (eventId: string, updates: Partial<Event>) => {
    setEvents((prev) =>
      prev.map((event) => {
        if (event.id === eventId) {
          const updatedEvent = { ...event, ...updates };
          
          // Notify participants of update
          event.participants.forEach((participantName) => {
            const usersData = localStorage.getItem('users');
            const users = usersData ? JSON.parse(usersData) : [];
            const participant = users.find((u: any) => u.username === participantName);
            
            if (participant && participant.id !== user?.id) {
              addNotification({
                userId: participant.id,
                type: 'update',
                eventId: event.id,
                eventTitle: event.title,
                message: `${user?.username} updated "${event.title}"`,
                read: false,
                timestamp: new Date().toISOString(),
              });
            }
          });
          
          return updatedEvent;
        }
        return event;
      })
    );
  };

  const deleteEvent = (eventId: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== eventId));
    setMessages((prev) => prev.filter((msg) => msg.eventId !== eventId));
  };

  const inviteParticipant = (eventId: string, username: string): boolean => {
    const usersData = localStorage.getItem('users');
    const users = usersData ? JSON.parse(usersData) : [];
    const invitedUser = users.find((u: any) => u.username === username);

    if (!invitedUser) return false;

    setEvents((prev) =>
      prev.map((event) => {
        if (event.id === eventId && !event.participants.includes(username)) {
          // Add notification for invited user
          addNotification({
            userId: invitedUser.id,
            type: 'invitation',
            eventId: event.id,
            eventTitle: event.title,
            message: `${user?.username} invited you to "${event.title}"`,
            read: false,
            timestamp: new Date().toISOString(),
          });

          return {
            ...event,
            participants: [...event.participants, username],
          };
        }
        return event;
      })
    );

    return true;
  };

  const updateNotes = (eventId: string, notes: string) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId ? { ...event, notes } : event
      )
    );
  };

  const addResource = (eventId: string, resource: { name: string; url: string }) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId
          ? { ...event, resources: [...event.resources, resource] }
          : event
      )
    );
  };

  const sendMessage = (eventId: string, content: string) => {
    if (!user) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      eventId,
      senderId: user.id,
      senderName: user.username,
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMessage]);

    // Notify other participants
    const event = events.find((e) => e.id === eventId);
    if (event) {
      event.participants.forEach((participantName) => {
        const usersData = localStorage.getItem('users');
        const users = usersData ? JSON.parse(usersData) : [];
        const participant = users.find((u: any) => u.username === participantName);
        
        if (participant && participant.id !== user.id) {
          addNotification({
            userId: participant.id,
            type: 'message',
            eventId: event.id,
            eventTitle: event.title,
            message: `${user.username} sent a message in "${event.title}"`,
            read: false,
            timestamp: new Date().toISOString(),
          });
        }
      });
    }
  };

  const getEventMessages = (eventId: string): Message[] => {
    return messages.filter((msg) => msg.eventId === eventId);
  };

  const getUserNotifications = (): Notification[] => {
    if (!user) return [];
    return notifications.filter((notif) => notif.userId === user.id);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const addNotification = (notification: Omit<Notification, 'id'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString() + Math.random(),
    };
    setNotifications((prev) => [...prev, newNotification]);
  };

  const joinEvent = (eventId: string) => {
    if (!user) return;
    
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId
          ? { ...event, activeUsers: [...new Set([...event.activeUsers, user.username])] }
          : event
      )
    );
  };

  const leaveEvent = (eventId: string) => {
    if (!user) return;
    
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId
          ? { ...event, activeUsers: event.activeUsers.filter((u) => u !== user.username) }
          : event
      )
    );
  };

  return (
    <DataContext.Provider
      value={{
        events,
        messages,
        notifications,
        createEvent,
        updateEvent,
        deleteEvent,
        inviteParticipant,
        updateNotes,
        addResource,
        sendMessage,
        getEventMessages,
        getUserNotifications,
        markNotificationAsRead,
        joinEvent,
        leaveEvent,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
