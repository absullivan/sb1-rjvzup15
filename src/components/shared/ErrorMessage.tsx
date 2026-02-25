interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg">
      <p className="text-white text-sm">{message}</p>
    </div>
  );
}
