interface StepIndicatorProps {
  steps: string[];
  activeStep: number;
}

export default function StepIndicator({ steps, activeStep }: StepIndicatorProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 15 }}>
      {steps.map((label, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontWeight: 'bold',
                background: i < activeStep ? '#28a745' : i === activeStep ? '#ffa500' : 'rgba(255,255,255,0.25)',
                color: 'white',
              }}
            >
              {i < activeStep ? '✓' : i + 1}
            </div>
            <div style={{ fontSize: 11, opacity: 0.8, color: 'white', marginTop: 2 }}>{label}</div>
          </div>
          {i < steps.length - 1 && (
            <div
              style={{
                width: 40,
                height: 2,
                background: i < activeStep ? '#28a745' : 'rgba(255,255,255,0.3)',
                marginBottom: 16,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
