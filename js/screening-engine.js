/**
 * Screening Engine - Inspired by Recruit by Zariya AI
 * 
 * Demonstrates autonomous phone & video screening:
 * - Structured voice conversation rounds
 * - Real-time transcript generation with speaker attribution
 * - Objective, rubric-based scoring across calibrated competencies
 * - Auditable evaluation evidence and verified recommendations
 */

const ScreeningEngine = {
  activeRole: 'backend',
  playbackState: 'stopped', // 'stopped', 'playing', 'paused'
  currentStepIndex: 0,
  playbackTimer: null,

  roleProfiles: {
    backend: {
      roleTitle: 'Staff Backend Distributed Systems Engineer',
      department: 'Infrastructure & Platform',
      targetScore: 9.4,
      verdict: 'Recommended for Final Technical Panel',
      verdictNote: 'Demonstrated deep expertise in distributed consensus, Raft protocol edge cases, and high-throughput zero-loss pipeline architectures.',
      rubric: [
        { name: 'Distributed Systems & Concurrency', score: 9.6, max: 10, fillClass: 'high' },
        { name: 'Failure Recovery & Observability', score: 9.2, max: 10, fillClass: 'high' },
        { name: 'Communication & Problem Framing', score: 9.4, max: 10, fillClass: 'high' },
        { name: 'Engineering Leadership & Trade-offs', score: 9.1, max: 10, fillClass: 'high' }
      ],
      dialogue: [
        {
          speaker: 'ai',
          name: 'Zariya Screening Agent',
          timestamp: '00:08',
          text: 'Hi Alexander, thanks for taking this call. To start, could you describe a scenario where you had to troubleshoot a cascading failure in a distributed microservices environment?'
        },
        {
          speaker: 'candidate',
          name: 'Alexander Chen (Candidate)',
          timestamp: '00:32',
          text: 'Certainly. At my previous team, a downstream payment gateway had a 400ms latency spike. Because our connection pool timeout was improperly tuned, the upstream worker threads became saturated, triggering thread starvation across all services.'
        },
        {
          speaker: 'ai',
          name: 'Zariya Screening Agent',
          timestamp: '00:58',
          text: 'How did you prevent that from recurring under production load?'
        },
        {
          speaker: 'candidate',
          name: 'Alexander Chen (Candidate)',
          timestamp: '01:25',
          text: 'We introduced adaptive circuit breaking with Envoy, isolated thread pools via bulkhead patterns, and instituted strict SLA timeouts so failures shed load immediately without propagating.'
        },
        {
          speaker: 'ai',
          name: 'Zariya Screening Agent',
          timestamp: '01:48',
          text: 'Thank you. That covers our resilience criteria. Your evaluation is now calibrated against our engineering benchmark.'
        }
      ]
    },

    marketing: {
      roleTitle: 'Growth Product Marketing Lead',
      department: 'Marketing & Demand Gen',
      targetScore: 9.1,
      verdict: 'Recommended for Hiring Manager Round',
      verdictNote: 'Strong analytical foundation in B2B SaaS CAC/LTV payback, programmatic outbound sequencing, and customer segmentation.',
      rubric: [
        { name: 'Go-to-Market Strategy & Positioning', score: 9.3, max: 10, fillClass: 'high' },
        { name: 'Unit Economics & CAC Payback', score: 9.0, max: 10, fillClass: 'high' },
        { name: 'Cross-Functional Product Alignment', score: 8.9, max: 10, fillClass: 'high' },
        { name: 'Messaging Clarity & Articulation', score: 9.4, max: 10, fillClass: 'high' }
      ],
      dialogue: [
        {
          speaker: 'ai',
          name: 'Zariya Screening Agent',
          timestamp: '00:06',
          text: 'Hello Priya, thanks for joining. When entering an overcrowded market segment, how do you discover and test a differentiated value proposition?'
        },
        {
          speaker: 'candidate',
          name: 'Priya Sharma (Candidate)',
          timestamp: '00:36',
          text: 'I start by analyzing win-loss interviews and churn notes rather than top-of-funnel traffic. For instance, in my last role, 40% of churn was due to compliance friction, so we repositioned our product around automated SOC-2 compliance.'
        },
        {
          speaker: 'ai',
          name: 'Zariya Screening Agent',
          timestamp: '01:04',
          text: 'What was the quantified impact on CAC and qualified sales opportunities?'
        },
        {
          speaker: 'candidate',
          name: 'Priya Sharma (Candidate)',
          timestamp: '01:31',
          text: 'Enterprise deal cycle compressed from 65 days to 28 days, and inbound qualified opportunities increased by 140% over two quarters while CAC dropped 22%.'
        }
      ]
    },

    sales: {
      roleTitle: 'Enterprise Account Executive',
      department: 'Strategic Enterprise Sales',
      targetScore: 9.2,
      verdict: 'Recommended for VP Sales Presentation',
      verdictNote: 'Demonstrated rigorous MEDDPICC qualification discipline, multi-threaded stakeholder navigation, and $250k+ ACV deal closures.',
      rubric: [
        { name: 'MEDDPICC Qualification Rigor', score: 9.5, max: 10, fillClass: 'high' },
        { name: 'Executive Economic Buyer Discovery', score: 9.1, max: 10, fillClass: 'high' },
        { name: 'Objection Handling & Value Anchoring', score: 9.0, max: 10, fillClass: 'high' },
        { name: 'Commercial Negotiation Velocity', score: 9.2, max: 10, fillClass: 'high' }
      ],
      dialogue: [
        {
          speaker: 'ai',
          name: 'Zariya Screening Agent',
          timestamp: '00:08',
          text: 'Welcome Marcus. Walk me through how you identify and cultivate the true Economic Buyer when dealing with resistant department champions.'
        },
        {
          speaker: 'candidate',
          name: 'Marcus Miller (Candidate)',
          timestamp: '00:39',
          text: 'I never rely on a single champion. I map the organization early and tie our solution directly to corporate strategic priorities that the CFO or COO reported in quarterly statements.'
        },
        {
          speaker: 'ai',
          name: 'Zariya Screening Agent',
          timestamp: '01:10',
          text: 'How do you overcome enterprise procurement requesting a 30% discount at contract signature?'
        },
        {
          speaker: 'candidate',
          name: 'Marcus Miller (Candidate)',
          timestamp: '01:38',
          text: 'I never trade price for free. I trade on value: multi-year prepayment, case study commitments, or adjusting implementation scope without compromising core ARR.'
        }
      ]
    }
  },

  init() {
    this.bindEvents();
    this.renderRole(this.activeRole);
  },

  bindEvents() {
    // Role selection tabs
    document.querySelectorAll('.role-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        const role = e.currentTarget.getAttribute('data-role');
        if (role && this.roleProfiles[role]) {
          this.switchRole(role);
        }
      });
    });

    // Playback control button (if present)
    const playBtn = document.getElementById('btn-play-screening');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        this.togglePlayback();
      });
    }
  },

  switchRole(role) {
    this.activeRole = role;
    this.stopPlayback();

    document.querySelectorAll('.role-tab').forEach(tab => {
      tab.classList.toggle('active', tab.getAttribute('data-role') === role);
    });

    this.renderRole(role);
  },

  renderRole(roleKey) {
    const profile = this.roleProfiles[roleKey];
    if (!profile) return;

    // Update target score
    const scoreEl = document.getElementById('console-target-score');
    if (scoreEl) scoreEl.textContent = `${profile.targetScore} / 10`;

    // Update verdict & notes
    const verdictEl = document.getElementById('console-verdict');
    if (verdictEl) verdictEl.textContent = profile.verdict;

    const verdictNoteEl = document.getElementById('console-verdict-note');
    if (verdictNoteEl) verdictNoteEl.textContent = profile.verdictNote;

    // Render Rubric
    const rubricContainer = document.getElementById('console-rubric-list');
    if (rubricContainer) {
      rubricContainer.innerHTML = profile.rubric.map(item => `
        <div class="criteria-item">
          <div class="criteria-meta">
            <span>${item.name}</span>
            <span style="font-family: var(--font-mono);">${item.score} / ${item.max}</span>
          </div>
          <div class="criteria-bar-track">
            <div class="criteria-bar-fill ${item.fillClass}" style="width: ${(item.score / item.max) * 100}%;"></div>
          </div>
        </div>
      `).join('');
    }

    // Render Transcript
    const streamContainer = document.getElementById('console-transcript-stream');
    if (streamContainer) {
      streamContainer.innerHTML = profile.dialogue.map(entry => `
        <div class="transcript-entry ${entry.speaker === 'ai' ? 'is-ai' : ''}">
          <div class="speaker-label ${entry.speaker === 'ai' ? 'speaker-ai' : 'speaker-candidate'}">
            <span>${entry.name}</span>
            <span style="font-family: var(--font-mono); font-weight: normal; color: var(--gray-400);">${entry.timestamp}</span>
          </div>
          <div class="dialogue-text">${entry.text}</div>
        </div>
      `).join('');
      streamContainer.scrollTop = 0;
    }
  },

  togglePlayback() {
    const playBtn = document.getElementById('btn-play-screening');
    if (this.playbackState === 'playing') {
      this.stopPlayback();
      if (playBtn) playBtn.innerHTML = '▶ Replay Screening';
    } else {
      this.startPlayback();
      if (playBtn) playBtn.innerHTML = '⏹ Stop Simulation';
    }
  },

  startPlayback() {
    this.playbackState = 'playing';
    const streamContainer = document.getElementById('console-transcript-stream');
    if (!streamContainer) return;

    const profile = this.roleProfiles[this.activeRole];
    streamContainer.innerHTML = '';
    let idx = 0;

    this.playbackTimer = setInterval(() => {
      if (idx < profile.dialogue.length) {
        const entry = profile.dialogue[idx];
        const itemEl = document.createElement('div');
        itemEl.className = `transcript-entry ${entry.speaker === 'ai' ? 'is-ai' : ''}`;
        itemEl.innerHTML = `
          <div class="speaker-label ${entry.speaker === 'ai' ? 'speaker-ai' : 'speaker-candidate'}">
            <span>${entry.name}</span>
            <span style="font-family: var(--font-mono); font-weight: normal; color: var(--gray-400);">${entry.timestamp}</span>
          </div>
          <div class="dialogue-text">${entry.text}</div>
        `;
        streamContainer.appendChild(itemEl);
        streamContainer.scrollTop = streamContainer.scrollHeight;
        idx++;
      } else {
        this.stopPlayback();
        const playBtn = document.getElementById('btn-play-screening');
        if (playBtn) playBtn.innerHTML = '▶ Replay Screening';
      }
    }, 1200);
  },

  stopPlayback() {
    this.playbackState = 'stopped';
    if (this.playbackTimer) {
      clearInterval(this.playbackTimer);
      this.playbackTimer = null;
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ScreeningEngine.init();
});
