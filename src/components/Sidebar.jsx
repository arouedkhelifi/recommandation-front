export default function Sidebar() {
  return (
    <div className="col-auto bg-dark text-white d-flex flex-column align-items-start px-3" style={{minHeight: "100vh", width: "200px"}}>
      <h5 className="mt-3 mb-4">💬 History</h5>
      <button className="btn btn-primary w-100 mb-3">
        <span className="oi oi-plus"></span> New Analysis
      </button>
      <button className="btn btn-secondary w-100 d-flex justify-content-between align-items-center">
        recommendation 4.zip
        <span className="oi oi-data-transfer-download"></span>
      </button>
    </div>
  );
}
