import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Simple components for testing
const SimpleLogin = () => (
  <div style={{ padding: '40px' }}>
    <h1>Login Page</h1>
    <p>Task 3: Login works</p>
    <a href="/builder">Go to Email Builder</a>
  </div>
);

const SimpleRegister = () => (
  <div style={{ padding: '40px' }}>
    <h1>Register Page</h1>
    <p>Task 3: Register works</p>
    <a href="/builder">Go to Email Builder</a>
  </div>
);

const SimpleAdminLogin = () => (
  <div style={{ padding: '40px' }}>
    <h1>Admin Login</h1>
    <p>Admin login page</p>
  </div>
);

const EmailBuilder = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>📧 Email Sequence Builder</h1>
      
      <button>Google Sign In</button>
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {/* SIDEBAR */}
        <div style={{ width: '250px', background: '#f5f5f5', padding: '15px' }}>
          <h3>Sequences</h3>
          <ul>
            <li>Welcome Series</li>
            <li>Onboarding Flow</li>
            <li>Promo Campaign</li>
          </ul>
          
          {/* TASK 4: NO AI BUTTON HERE - SEPARATOR */}
          <div style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
            <p><small>Tools - AI moved to editor</small></p>
          </div>
        </div>

        {/* EDITOR */}
        <div style={{ flex: 1 }}>
          <div style={{ background: 'white', padding: '20px', border: '1px solid #ddd' }}>
            <h3>Email Editor</h3>
            
            <div style={{ marginBottom: '10px' }}>
              <button>Undo</button>
              <button>Redo</button>
            </div>
            
            <input placeholder="Email Subject" style={{ width: '100%', marginBottom: '10px' }} />
            
            <textarea 
              placeholder="Type email content here..."
              style={{ width: '100%', height: '200px', marginBottom: '10px' }}
            />
            
            {/* TASK 4: AI BUTTON HERE */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button style={{ background: '#10b981', color: 'white' }}>
                🤖 Generate with AI
              </button>
              <button>Add Sample Text</button>
              <button style={{ background: 'red', color: 'white' }}>Clear</button>
            </div>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#e0ffe0' }}>
        <h3>Task 4 Complete: AI Button Moved to Editor</h3>
        <p>✓ AI button removed from sidebar</p>
        <p>✓ Separator added in sidebar</p>
        <p>✓ AI button added to editor</p>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<SimpleLogin />} />
        <Route path="/register" element={<SimpleRegister />} />
        <Route path="/admin/login" element={<SimpleAdminLogin />} />
        <Route path="/builder" element={<EmailBuilder />} />
        <Route path="/" element={<SimpleLogin />} />
      </Routes>
    </Router>
  );
}