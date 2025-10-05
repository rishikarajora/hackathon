export default function LoadingScreen() {
  return (
    <div 
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: 'var(--background)' }}
    >
      <div className="loading-logo mb-8">
        D
      </div>
      <div 
        className="text-2xl font-semibold"
        style={{ color: 'var(--primary)' }}
      >
        DashInsightPro
      </div>
    </div>
  );
}
