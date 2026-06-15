/* ============================================================
   ADVANCED CYBER SECURITY PORTFOLIO — script.js
   Interactive terminal, navigation, form handlers, animations
   ============================================================ */

'use strict';

// ─── Hamburger Mobile Menu Toggle ───────────────────────────────────────────

const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
    navToggle.textContent = nav.classList.contains('show') ? '✕' : '☰';
  });

  // Close menu on click outside header
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header') && nav.classList.contains('show')) {
      nav.classList.remove('show');
      navToggle.textContent = '☰';
    }
  });
}

// ─── Sticky Header Scroll Effect ─────────────────────────────────────────────

const header = document.getElementById('header');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ─── Interactive Terminal Console (Home Page Only) ───────────────────────────

const terminalBody = document.getElementById('terminal-body');

if (terminalBody) {
  const terminalLines = [
    { text: '# rootsec --audit --target scope.rootsec.io', type: 'cmd' },
    { text: 'Initializing secure port scanning...', type: 'out' },
    { text: 'Scanning 65,535 TCP ports for vulnerabilities...', type: 'out' },
    { text: '[*] Discovery: Host is UP (latency: 14.2ms)', type: 'out' },
    { text: '[!] Warning: Port 21 (FTP) is running legacy vsftpd 2.3.4', type: 'warn' },
    { text: '[!] Warning: Port 80 (HTTP) lacks HTTPS/SSL certificates', type: 'warn' },
    { text: 'Analyzing SSL/TLS cipher suites on Port 443...', type: 'out' },
    { text: '[✓] SSL/TLS: Strong ciphers aligned (AES-GCM / ChaCha20)', type: 'success' },
    { text: 'Testing database endpoint sanitization...', type: 'out' },
    { text: '[✓] SQL Injection: Shield active. WAF active.', type: 'success' },
    { text: 'Target network architecture analysis...', type: 'out' },
    { text: '[✓] Threat Level: 0.1% (MINIMAL)', type: 'success' },
    { text: '# systemctl status firewall', type: 'cmd' },
    { text: '● firewall.service - Enterprise Threat Shield active', type: 'success' },
    { text: '  Active: active (running) since Sun 2026-06-14', type: 'success' },
    { text: '  Security policies fully synchronized.', type: 'success' },
    { text: '[✓] Target secure. Verification complete.', type: 'success' }
  ];

  let currentLineIndex = 0;

  function typeTerminalLines() {
    terminalBody.innerHTML = ''; // Clear preview initial state
    currentLineIndex = 0;
    
    function addNextLine() {
      if (currentLineIndex >= terminalLines.length) {
        // Add final input indicator with blinking cursor
        const cursorLine = document.createElement('div');
        cursorLine.className = 'terminal-line terminal-cursor';
        cursorLine.textContent = 'rootsec@guest:~$ ';
        terminalBody.appendChild(cursorLine);
        
        // Loop simulation every 15 seconds
        setTimeout(typeTerminalLines, 12000);
        return;
      }

      const lineData = terminalLines[currentLineIndex];
      const lineDiv = document.createElement('div');
      
      if (lineData.type === 'cmd') {
        lineDiv.className = 'terminal-line';
        lineDiv.textContent = '';
        terminalBody.appendChild(lineDiv);
        
        // Typewriter effect for command
        let charIndex = 0;
        function typeChar() {
          if (charIndex < lineData.text.length) {
            lineDiv.textContent += lineData.text[charIndex];
            charIndex++;
            setTimeout(typeChar, 40);
          } else {
            currentLineIndex++;
            setTimeout(addNextLine, 500);
          }
        }
        typeChar();
      } else {
        // Direct print for system output
        lineDiv.className = `terminal-line ${lineData.type === 'success' ? 'success' : lineData.type === 'warn' ? 'warning' : 'output'}`;
        lineDiv.textContent = lineData.text;
        terminalBody.appendChild(lineDiv);
        
        // Auto scroll terminal window to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
        
        currentLineIndex++;
        setTimeout(addNextLine, lineData.type === 'success' ? 700 : 350);
      }
    }

    addNextLine();
  }

  // Start simulation on load
  typeTerminalLines();
}

// ─── Secure Contact Form Handler (Contact Page Only) ──────────────────────────

function handleSecureSubmit(e) {
  e.preventDefault();

  const form = document.getElementById('contact-form');
  const successScreen = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  if (!form || !successScreen || !submitBtn) return;

  // Visual loading feedback
  submitBtn.disabled = true;
  submitBtn.innerHTML = 'Encrypting Payload (AES-256) & Transmitting...';
  submitBtn.style.opacity = '0.75';

  // Simulate secure SSL encryption tunnel delay (1.5 seconds)
  setTimeout(() => {
    form.style.display = 'none';
    successScreen.style.display = 'block';
  }, 1500);
}

function resetSecureForm() {
  const form = document.getElementById('contact-form');
  const successScreen = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  if (form && successScreen && submitBtn) {
    form.reset();
    form.style.display = 'block';
    successScreen.style.display = 'none';
    
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Transmit Message (AES-256) ⚡';
    submitBtn.style.opacity = '1';
  }
}
