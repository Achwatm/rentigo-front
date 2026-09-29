interface ErrorMessageProps {
  message: string
  className?: string
}

export default function ErrorMessage({ message, className = '' }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className={`rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400 ${className}`}
    >
      {message}
    </div>
  )
}
