import { useState } from 'react';
import { useData, Event } from '../contexts/DataContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';

interface InviteParticipantDialogProps {
  event: Event;
  isOpen: boolean;
  onClose: () => void;
}

export const InviteParticipantDialog = ({
  event,
  isOpen,
  onClose,
}: InviteParticipantDialogProps) => {
  const { inviteParticipant } = useData();
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) {
      toast.error('Please enter a username');
      return;
    }

    if (event.participants.includes(username)) {
      toast.error('User is already a participant');
      return;
    }

    const success = inviteParticipant(event.id, username);

    if (success) {
      toast.success(`Invitation sent to ${username}!`);
      setUsername('');
      onClose();
    } else {
      toast.error('User not found');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Invite Participant
          </DialogTitle>
          <DialogDescription className="text-gray-600 dark:text-gray-400">
            Enter the username of the person you want to invite
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-gray-900 dark:text-white">
              Username
            </Label>
            <Input
              id="username"
              placeholder="johndoe"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
            >
              <UserPlus className="mr-2 size-4" />
              Send Invitation
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
