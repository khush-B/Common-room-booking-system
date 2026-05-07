interface AlertProps {
  type: 'success' | 'error';
  message: string;
}

export default function Alert({ type, message }: AlertProps) {
  if (!message) return null;

  const styles: React.CSSProperties =
    type === 'success'
      ? { background: '#f0fff4', color: '#155724', border: '1px solid #c3e6cb' }
      : { background: '#fff0f0', color: '#c0392b', border: '1px solid #fad7d7' };

  return (
    <div
      style={{
        padding: '12px 15px',
        marginBottom: 15,
        borderRadius: 10,
        fontSize: 14,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        ...styles,
      }}
    >
      {type === 'success' ? '✅' : '⚠️'} <span>{message}</span>
    </div>
  );
}
