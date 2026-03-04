import { useState, useEffect } from 'react';
import { useData, Event } from '../contexts/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Save, Link as LinkIcon, FileText, Plus } from 'lucide-react';
import { toast } from 'sonner';

interface CollaborationWorkspaceProps {
  event: Event;
}

export const CollaborationWorkspace = ({ event }: CollaborationWorkspaceProps) => {
  const { updateNotes, addResource } = useData();
  const [notes, setNotes] = useState(event.notes || '');
  const [resourceName, setResourceName] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [isAddingResource, setIsAddingResource] = useState(false);

  // Simulate real-time update effect
  useEffect(() => {
    setNotes(event.notes || '');
  }, [event.notes]);

  const handleSaveNotes = () => {
    updateNotes(event.id, notes);
    toast.success('Notes saved successfully!');
  };

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();

    if (!resourceName || !resourceUrl) {
      toast.error('Please fill in both fields');
      return;
    }

    addResource(event.id, { name: resourceName, url: resourceUrl });
    toast.success('Resource added successfully!');
    setResourceName('');
    setResourceUrl('');
    setIsAddingResource(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Shared Notes */}
      <Card className="border-gray-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
            <FileText className="size-5" />
            Shared Notes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Start taking collaborative notes..."
            rows={12}
            className="bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white resize-none"
          />
          <Button
            onClick={handleSaveNotes}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
          >
            <Save className="mr-2 size-4" />
            Save Notes
          </Button>
          <p className="text-xs text-gray-500 dark:text-gray-500 text-center">
            Changes are visible to all participants in real-time
          </p>
        </CardContent>
      </Card>

      {/* Resources */}
      <Card className="border-gray-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
              <LinkIcon className="size-5" />
              Resources
            </CardTitle>
            {!isAddingResource && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setIsAddingResource(true)}
                className="border-gray-300 dark:border-slate-600"
              >
                <Plus className="mr-1 size-3" />
                Add
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {isAddingResource && (
            <form onSubmit={handleAddResource} className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg space-y-3">
              <div className="space-y-2">
                <Label htmlFor="resource-name" className="text-gray-900 dark:text-white">
                  Resource Name
                </Label>
                <Input
                  id="resource-name"
                  placeholder="Meeting Document"
                  value={resourceName}
                  onChange={(e) => setResourceName(e.target.value)}
                  className="bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="resource-url" className="text-gray-900 dark:text-white">
                  URL
                </Label>
                <Input
                  id="resource-url"
                  type="url"
                  placeholder="https://example.com/doc"
                  value={resourceUrl}
                  onChange={(e) => setResourceUrl(e.target.value)}
                  className="bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  type="submit"
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Add Resource
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIsAddingResource(false);
                    setResourceName('');
                    setResourceUrl('');
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {event.resources.length === 0 && !isAddingResource ? (
            <div className="text-center py-8">
              <LinkIcon className="size-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                No resources added yet
              </p>
              <Button
                size="sm"
                onClick={() => setIsAddingResource(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="mr-2 size-4" />
                Add First Resource
              </Button>
            </div>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {event.resources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <LinkIcon className="size-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white truncate">
                      {resource.name}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                      {resource.url}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
