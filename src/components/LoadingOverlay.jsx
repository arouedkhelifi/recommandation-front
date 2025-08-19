export default function LoadingOverlay({ loading, message = "Analyzing..." }) {
  if (!loading) return null;

  return (
    <div 
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        zIndex: 9999
      }}
    >
      <div className="text-center text-white">
        {/* Boosted Spinner */}
        <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <div className="h5">{message}</div>
      </div>
    </div>
  );
}