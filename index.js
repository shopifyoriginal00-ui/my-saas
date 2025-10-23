const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>My First SaaS - Email Validator</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        
        .container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          max-width: 600px;
          width: 100%;
        }
        
        h1 {
          color: #333;
          margin-bottom: 10px;
          font-size: 32px;
          text-align: center;
        }
        
        .subtitle {
          color: #666;
          text-align: center;
          margin-bottom: 30px;
        }
        
        .success-badge {
          background: #4CAF50;
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 12px;
          display: inline-block;
          margin-bottom: 20px;
        }
        
        textarea {
          width: 100%;
          min-height: 200px;
          padding: 15px;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          font-family: monospace;
          font-size: 14px;
          resize: vertical;
        }
        
        textarea:focus {
          outline: none;
          border-color: #667eea;
        }
        
        button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 15px 40px;
          font-size: 18px;
          border-radius: 50px;
          cursor: pointer;
          width: 100%;
          margin-top: 20px;
          font-weight: bold;
          transition: transform 0.2s;
        }
        
        button:hover {
          transform: translateY(-2px);
        }
        
        #results {
          margin-top: 30px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 10px;
          display: none;
        }
        
        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .stat {
          text-align: center;
          padding: 15px;
          background: white;
          border-radius: 10px;
        }
        
        .stat-number {
          font-size: 24px;
          font-weight: bold;
          color: #667eea;
        }
        
        .stat-label {
          font-size: 12px;
          color: #999;
          margin-top: 5px;
        }
        
        .valid-emails, .invalid-emails {
          margin-top: 20px;
        }
        
        .label {
          font-weight: bold;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .copy-btn {
          background: #4CAF50;
          color: white;
          border: none;
          padding: 8px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 14px;
        }
        
        .premium-box {
          background: linear-gradient(135deg, #FFD700, #FFA500);
          padding: 20px;
          border-radius: 10px;
          margin-top: 30px;
          text-align: center;
        }
        
        .premium-box h3 {
          color: #000;
          margin-bottom: 10px;
        }
        
        .price {
          font-size: 36px;
          font-weight: bold;
          color: #000;
        }
        
        .launch-badge {
          background: #FF4757;
          color: white;
          padding: 5px 15px;
          border-radius: 20px;
          position: absolute;
          top: 20px;
          right: 20px;
          font-size: 12px;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
        
        .footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #e0e0e0;
          color: #666;
          font-size: 14px;
        }
        
        @media (max-width: 600px) {
          .container {
            padding: 20px;
          }
          
          h1 {
            font-size: 24px;
          }
          
          .stats {
            grid-template-columns: 1fr;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="launch-badge">🚀 Just Launched!</div>
        
        <div class="success-badge">✨ 100% FREE Tool</div>
        
        <h1>📧 Email Validator Pro</h1>
        <p class="subtitle">Clean your email list in seconds - Remove invalid emails instantly!</p>
        
        <textarea 
          id="emailInput" 
          placeholder="Enter emails to validate (one per line)...

Example:
john@gmail.com
invalid.email@
sarah@yahoo.com
test@company.com"></textarea>
        
        <button onclick="validateEmails()">⚡ Validate Emails Now</button>
        
        <div id="results">
          <div class="stats">
            <div class="stat">
              <div class="stat-number" id="totalCount">0</div>
              <div class="stat-label">Total Emails</div>
            </div>
            <div class="stat">
              <div class="stat-number" id="validCount">0</div>
              <div class="stat-label">Valid ✅</div>
            </div>
            <div class="stat">
              <div class="stat-number" id="invalidCount">0</div>
              <div class="stat-label">Invalid ❌</div>
            </div>
          </div>
          
          <div class="valid-emails">
            <div class="label">
              ✅ Valid Emails
              <button class="copy-btn" onclick="copyValid()">📋 Copy</button>
            </div>
            <textarea id="validEmails" readonly style="height: 100px;"></textarea>
          </div>
          
          <div class="invalid-emails">
            <div class="label">❌ Invalid Emails</div>
            <textarea id="invalidEmails" readonly style="height: 100px;"></textarea>
          </div>
        </div>
        
        <div class="premium-box">
          <h3>🎯 Want More Features?</h3>
          <div class="price">Coming Soon!</div>
          <p>API Access • Bulk Upload • Export to Excel</p>
        </div>
        
        <div class="footer">
          Made with ❤️ by You • Powered by Free Hosting
        </div>
      </div>
      
      <script>
        function validateEmails() {
          const input = document.getElementById('emailInput').value;
          const emails = input.split('\\n').filter(e => e.trim());
          
          if (emails.length === 0) {
            alert('Please enter some emails to validate!');
            return;
          }
          
          const validEmails = [];
          const invalidEmails = [];
          
          // Email validation regex
          const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
          
          emails.forEach(email => {
            const trimmed = email.trim();
            if (emailRegex.test(trimmed)) {
              validEmails.push(trimmed);
            } else if (trimmed) {
              invalidEmails.push(trimmed);
            }
          });
          
          // Update stats
          document.getElementById('totalCount').textContent = emails.length;
          document.getElementById('validCount').textContent = validEmails.length;
          document.getElementById('invalidCount').textContent = invalidEmails.length;
          
          // Show results
          document.getElementById('validEmails').value = validEmails.join('\\n');
          document.getElementById('invalidEmails').value = invalidEmails.join('\\n');
          document.getElementById('results').style.display = 'block';
          
          // Smooth scroll to results
          document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
        }
        
        function copyValid() {
          const validEmails = document.getElementById('validEmails');
          validEmails.select();
          document.execCommand('copy');
          
          // Show feedback
          const btn = event.target;
          const originalText = btn.textContent;
          btn.textContent = '✅ Copied!';
          btn.style.background = '#4CAF50';
          
          setTimeout(() => {
            btn.textContent = originalText;
          }, 2000);
        }
        
        // Add sample data on first load
        window.onload = () => {
          const urlParams = new URLSearchParams(window.location.search);
          if (urlParams.get('demo') === 'true') {
            document.getElementById('emailInput').value = 
              'john.doe@gmail.com\\nsarah@yahoo.com\\ninvalid.email@\\ntest@company.com\\nbad-format\\nmike@outlook.com';
          }
        };
      </script>
    </body>
    </html>
  `);
});

// API endpoint for future use
app.get('/api/validate', (req, res) => {
  res.json({
    message: 'API endpoint ready for premium users',
    status: 'active'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

// For Vercel
module.exports = app;