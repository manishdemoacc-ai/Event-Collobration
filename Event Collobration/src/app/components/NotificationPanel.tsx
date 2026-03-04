import { useData } from '../contexts/DataContext';
import { useNavigate } from 'react-router';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Bell, Calendar, MessageSquare, UserPlus, X } from 'lucide-react';
import { format } from 'date-fns';
import { ScrollArea } from './ui/scroll-area';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel = ({ isOpen, onClose }: NotificationPanelProps) => {
  const { getUserNotifications, markNotificationAsRead } = useData();
  const navigate = useNavigate();
  const notifications = getUserNotifications().sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const handleNotificationClick = (notification: any) => {
    markNotificationAsRead(notification.id);
    if (notification.eventId) {
      navigate(`/event/${notification.eventId}`);
      onClose();
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'invitation':
        return <UserPlus className="size-5 text-blue-600 dark:text-blue-400" />;
      case 'message':
        return <MessageSquare className="size-5 text-green-600 dark:text-green-400" />;
      case 'update':
        return <Calendar className="size-5 text-purple-600 dark:text-purple-400" />;
      default:
        return <Bell className="size-5 text-gray-600 dark:text-gray-400" />;
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between text-gray-900 dark:text-white">
            <span className="flex items-center gap-2">
              <Bell className="size-5" />
              Notifications
            </span>
            {notifications.filter((n) => !n.read).length > 0 && (
              <Badge className="bg-red-500 text-white">
                {notifications.filter((n) => !n.read).length}
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-8rem)] mt-6">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Bell className="size-16 text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No notifications yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    notification.read
                      ? 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700'
                      : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                  } hover:bg-gray-50 dark:hover:bg-slate-700`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg">
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        {format(new Date(notification.timestamp), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                    {!notification.read && (
                      <div className="size-2 bg-blue-600 rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
