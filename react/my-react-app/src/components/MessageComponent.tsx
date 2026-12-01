
import { use } from "react";

interface MessageComponentProps {
  messagePromise: Promise<string>;
}

function MessageComponent({ messagePromise }: MessageComponentProps) {
  const message = use(messagePromise);

  return (
    <div className="message-card">
      <h2>Message from server</h2>
      <p>{message}</p>
    </div>
  );
}

export default MessageComponent;
