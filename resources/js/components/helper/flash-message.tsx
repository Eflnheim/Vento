import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

interface FlashMessageProps {
  message?: string;
}

export default function FlashMessage({ message }: FlashMessageProps) {
  if (!message) return null; 

  return (
    <div className="m-4">
      <Alert>
        <Terminal />
        <AlertTitle>Notification !</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    </div>
  );
}