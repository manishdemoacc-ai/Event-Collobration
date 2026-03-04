import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Edit,
  Trash2,
  UserPlus,
  MessageSquare,
  FileText,
  Eye,
} from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { EditEventDialog } from './EditEventDialog';
import { InviteParticipantDialog } from './InviteParticipantDialog';
import { CollaborationWorkspace } from './CollaborationWorkspace';
import { ChatPanel } from './ChatPanel';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

export const EventPage = () => {
  const { eventId } = useParams();
  const { user } = useAuth();
  const { events, deleteEvent, joinEvent, leaveEvent } = useData();
  const navigate = useNavigate();

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const event = events.find((e) => e.id === eventId);

  useEffect(() => {
    if (event && user) {
      joinEvent(event.id);
      
      return () => {
        leaveEvent(event.id);
      };
    }
  }, [event?.id, user?.id]);

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Event not found
        </h1>
        <Button onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
      </div>
    );
  }

  const isCreator = event.creatorId === user?.id;
  const isParticipant = event.participants.includes(user?.username || '');

  const handleDelete = () => {
    deleteEvent(event.id);
    toast.success('Event deleted successfully');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/dashboard')}
          className="rounded-full hover:bg-gray-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {event.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Created by {event.creatorName}
          </p>
        </div>
        {isCreator && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(true)}
              className="border-gray-300 dark:border-slate-600"
            >
              <Edit className="mr-2 size-4" />
              Edit
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(true)}
              className="border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Trash2 className="mr-2 size-4" />
              Delete
            </Button>
          </div>
        )}
      </div>

      {/* Event Details Card */}
      <Card className="border-gray-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-white">Event Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="size-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {format(new Date(event.date), 'EEEE, MMMM dd, yyyy')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="size-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Time</p>
                  <p className="font-medium text-gray-900 dark:text-white">{event.time}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-red-600 dark:text-red-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {event.location || 'No location specified'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FileText className="size-5 text-purple-600 dark:text-purple-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Description</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {event.description || 'No description provided'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="size-5 text-orange-600 dark:text-orange-400 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Participants ({event.participants.length})
                    </p>
                    {isCreator && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setIsInviteDialogOpen(true)}
                        className="border-gray-300 dark:border-slate-600"
                      >
                        <UserPlus className="mr-1 size-3" />
                        Invite
                      </Button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {event.participants.map((participant) => (
                      <Badge
                        key={participant}
                        variant="secondary"
                        className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                      >
                        {participant}
                        {event.activeUsers.includes(participant) && (
                          <span className="ml-1">
                            <Eye className="size-3 inline" />
                          </span>
                        )}
                      </Badge>
                    ))}
                  </div>
                  {event.activeUsers.length > 0 && (
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                      {event.activeUsers.length} user{event.activeUsers.length !== 1 ? 's' : ''} currently viewing
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Collaboration Tabs */}
      {isParticipant && (
        <Tabs defaultValue="workspace" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
            <TabsTrigger
              value="workspace"
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white"
            >
              <FileText className="mr-2 size-4" />
              Workspace
            </TabsTrigger>
            <TabsTrigger
              value="chat"
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white"
            >
              <MessageSquare className="mr-2 size-4" />
              Chat
            </TabsTrigger>
          </TabsList>

          <TabsContent value="workspace" className="mt-6">
            <CollaborationWorkspace event={event} />
          </TabsContent>

          <TabsContent value="chat" className="mt-6">
            <ChatPanel event={event} />
          </TabsContent>
        </Tabs>
      )}

      {!isParticipant && (
        <Card className="border-gray-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg">
          <CardContent className="py-12 text-center">
            <Users className="size-16 mx-auto mb-4 text-gray-400 dark:text-gray-600" />
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              You are not a participant in this event
            </p>
          </CardContent>
        </Card>
      )}

      <EditEventDialog
        event={event}
        isOpen={isEditDialogOpen}
        onClose={() => setIsEditDialogOpen(false)}
      />

      <InviteParticipantDialog
        event={event}
        isOpen={isInviteDialogOpen}
        onClose={() => setIsInviteDialogOpen(false)}
      />

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-gray-900 dark:text-white">
              Delete Event
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-600 dark:text-gray-400">
              Are you sure you want to delete this event? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
