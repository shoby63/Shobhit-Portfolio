// ─── PORTFOLIO DATA ───────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About & Experience', path: '/about' },
  { label: 'Work & Skills', path: '/work' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

export const STATS = [
  { num: '1M+', label: 'Users Served' },
  { num: '2+', label: 'Years Experience' },
  { num: '3★', label: 'CodeChef Rating' },
  { num: '99.9%', label: 'Uptime Target' },
]

export const ABOUT_FACTS = [
  { label: 'Location', value: 'India' },
  { label: 'Currently', value: 'Tata Consultancy Services' },
  { label: 'Project', value: 'TCS iON – Digital Learning' },
  { label: 'Open to', value: 'Senior / Lead Roles' },
  { label: 'DSA', value: '3★ CodeChef' },
  { label: 'Availability', value: 'Open to Opportunities' },
]

export const EXPERIENCE = [
  {
    id: 1,
    period: 'Aug 2023 — Present',
    role: 'Software Engineer',
    company: 'Tata Consultancy Services (TCS)',
    project: 'TCS iON — Digital Learning Platform',
    description:
      'Engineering scalable full-stack features for TCS iON, a digital learning platform serving 1M+ concurrent users. Architected real-time examination systems using WebSockets, integrated CI/CD pipelines with Jenkins, and drove performance improvements across the Ruby on Rails backend.',
    bullets: [
      'Designed WebSocket-based proctoring & real-time exam delivery for 1M+ users',
      'Maintained zero-downtime deployments via Jenkins CI/CD + Passenger Server',
      'Refactored legacy Rails services, cutting average API response time by ~35%',
      'Implemented GraphQL layer reducing over-fetching on mobile clients by 60%',
      'Collaborated on PostgreSQL query optimization, reducing p99 latency by 28%',
    ],
    chips: ['Ruby on Rails', 'React.js', 'Redux Toolkit', 'WebSockets', 'PostgreSQL', 'Jenkins', 'GraphQL'],
    type: 'current',
  },
  {
    id: 2,
    period: 'Jan 2023 — Jul 2023',
    role: 'Full Stack Developer Intern',
    company: 'Code Inbound LLP',
    project: 'Client Product Suite',
    description:
      'Built and shipped production features across multiple client projects using Node.js microservices and Vue.js frontends. Delivered RESTful API integrations, contributed to MongoDB schema design, and implemented authentication flows.',
    bullets: [
      'Developed RESTful APIs with Node.js/Express handling 10k+ daily requests',
      'Built dynamic Vue.js dashboards with real-time data via Socket.io',
      'Designed MongoDB schemas optimized for analytics workloads',
      'Implemented JWT-based auth with role-based access control',
    ],
    chips: ['Node.js', 'Express.js', 'Vue.js', 'MongoDB', 'Socket.io', 'REST APIs'],
    type: 'past',
  },
]

export const PROJECTS = [
  {
    id: 1,
    name: 'TCS iON',
    tagline: 'Digital Learning Platform',
    description:
      'Large-scale EdTech platform serving 1M+ users. Contributed to real-time exam delivery, proctoring systems, performance optimization, and CI/CD pipelines ensuring 99.9% uptime.',
    impact: '1M+ users · Zero-downtime deploys · 35% faster APIs',
    chips: ['Ruby on Rails', 'React', 'Redux', 'WebSockets', 'PostgreSQL', 'Jenkins'],
    github: '#',
    live: '#',
    accent: '#6366f1',
    featured: true,
  },
  {
    id: 2,
    name: 'Chatter Box',
    tagline: 'Real-time Chat Application',
    description:
      'Full-stack real-time messaging app with WebSocket-powered instant delivery, room-based conversations, typing indicators, and read receipts. Built for scale with Node.js backend.',
    impact: 'Sub-100ms message latency · Rooms + DMs · Typing indicators',
    chips: ['Node.js', 'Socket.io', 'React', 'MongoDB', 'Express'],
    github: 'https://github.com/shobhitgupta',
    live: '#',
    accent: '#06b6d4',
    featured: false,
  },
  {
    id: 3,
    name: 'Imegia',
    tagline: 'Image & PDF Compression Tool',
    description:
      'Browser-based compression utility supporting images (JPEG, PNG, WebP) and PDFs. Achieves 60-80% file size reduction with quality control sliders and batch processing.',
    impact: '60-80% compression · Batch mode · Browser-native processing',
    chips: ['React', 'TypeScript', 'Canvas API', 'PDF.js', 'Web Workers'],
    github: 'https://github.com/shobhitgupta',
    live: '#',
    accent: '#22c55e',
    featured: false,
  },
]

export const SKILLS = {
  Languages: [
    { name: 'Ruby', level: 88 },
    { name: 'JavaScript / TypeScript', level: 92 },
    { name: 'SQL', level: 82 },
    { name: 'HTML / CSS', level: 90 },
  ],
  Frameworks: [
    { name: 'Ruby on Rails', level: 88 },
    { name: 'React.js + Redux', level: 90 },
    { name: 'Node.js + Express', level: 85 },
    { name: 'Vue.js', level: 78 },
  ],
  Databases: [
    { name: 'PostgreSQL', level: 84 },
    { name: 'MySQL', level: 82 },
    { name: 'MongoDB', level: 80 },
  ],
  DevOps: [
    { name: 'Jenkins CI/CD', level: 80 },
    { name: 'Linux / Shell', level: 78 },
    { name: 'Passenger Server', level: 75 },
    { name: 'Git / GitHub', level: 90 },
  ],
}

export const SKILL_BADGES = {
  Languages: ['Ruby', 'JavaScript', 'TypeScript', 'SQL', 'Bash'],
  Frameworks: ['Rails', 'React', 'Redux Toolkit', 'Node.js', 'Express', 'Vue.js', 'Socket.io'],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB'],
  'APIs & Protocols': ['REST', 'GraphQL', 'WebSockets'],
  DevOps: ['Jenkins', 'Passenger', 'Linux', 'Git', 'GitHub Actions'],
}

export const BLOG_POSTS = [
  {
    id: 'scaling-websockets',
    title: 'Scaling WebSockets for Real-Time Systems',
    subtitle: 'Lessons from building real-time exam delivery at TCS iON',
    date: 'Jul 15, 2025',
    readTime: '8 min read',
    tags: ['WebSockets', 'System Design', 'Real-time'],
    excerpt: "When you re building a proctored exam platform where a dropped connection means a failed exam for a student, reliability isn't optional. Here's how we architected WebSocket infrastructure to serve 1M+ concurrent users.",
    content: `## The Problem

Building real-time systems at scale is deceptively hard. When TCS iON needed to add live exam proctoring and real-time delivery for 1M+ concurrent users, we couldn't afford dropped connections or stale state.

The naive approach — a single Socket.io server — would buckle under load. We needed something architecturally sound.

## Why WebSockets Over HTTP Polling

The first decision was protocol. Long-polling was ruled out immediately:
- Polling every 2 seconds across 1M clients = **500k requests/sec** just for keep-alive
- HTTP overhead per request adds up fast
- Latency is unpredictable (up to 2s lag)

WebSockets gave us:
- **Persistent bidirectional connections** with negligible overhead after handshake
- Sub-100ms event delivery
- Server-push capability (critical for proctoring alerts)

## Architecture: Horizontal Scaling

The core challenge with WebSockets is stickiness. A message sent to Server A can't reach a client connected to Server B without a pub/sub layer.

\`\`\`
Client ──▶ Load Balancer (sticky sessions)
                │
         ┌──────┴──────┐
         ▼             ▼
     Server A       Server B
         │             │
         └──── Redis Pub/Sub ────┘
                │
           PostgreSQL (event log)
\`\`\`

We used **Redis pub/sub** as the message bus between Socket.io nodes. Each server subscribes to relevant channels; when a proctoring event fires on Server A, Redis fans it out to all nodes, which forward it to their local clients.

## Connection State Management

One subtlety we missed initially: **clients reconnect**. A student losing WiFi mid-exam would reconnect to a potentially different server. We solved this with:

1. **Session tokens** — each exam session has a UUID stored in Redis with TTL
2. **State reconciliation** — on reconnect, client requests a state diff rather than full refresh
3. **Heartbeat protocol** — 30s ping/pong, disconnect after 3 missed pongs

\`\`\`javascript
// Reconnect handler
socket.on('reconnect', async () => {
  const sessionState = await redis.get(\`exam:\${sessionId}\`);
  socket.emit('state:reconcile', JSON.parse(sessionState));
});
\`\`\`

## Lessons Learned

- **Sticky sessions are a crutch, not a solution** — they limit horizontal scaling. Invest in pub/sub early.
- **Always plan for reconnection** — in unreliable network environments (mobile exams), reconnect paths are as important as the happy path.
- **Monitor connection counts, not just request rates** — a gradual WebSocket connection leak is invisible to standard HTTP monitoring.
- **Test with real network conditions** — packet loss at 2% completely changes behavior. Use tools like \`tc netem\` in staging.

## Results

After rolling this out across TCS iON's exam infrastructure:
- P99 event delivery latency: **< 120ms**
- Connection drop rate during peak: **< 0.3%**
- Proctoring alert delivery rate: **99.7%**

Real-time at scale is solvable — it just requires thinking beyond the single-server model from day one.
    `.trim(),
  },
  {
    id: 'cicd-production',
    title: 'CI/CD in Production: Lessons from TCS',
    subtitle: 'Zero-downtime deployments, Jenkins pipelines, and what breaks in real life',
    date: 'Jun 2, 2025',
    readTime: '6 min read',
    tags: ['DevOps', 'CI/CD', 'Jenkins'],
    excerpt:
      'Deploying to production on a platform used by a million people concentrates the mind. Here are the patterns, pitfalls, and processes that made our Jenkins pipelines reliable enough to ship daily.',
    content: `
## The Stakes

When your CI/CD pipeline is the gateway to a platform used by 1M+ students mid-exam, a bad deploy isn't just embarrassing — it's a real-world disruption. This is what forced us to take deployment engineering seriously.

## Pipeline Architecture

Our Jenkins pipeline runs 6 stages for every merge to \`main\`:

\`\`\`
1. Lint & Static Analysis   (~2 min)
2. Unit Tests               (~8 min)
3. Integration Tests        (~12 min)
4. Build & Asset Compile    (~4 min)
5. Staging Deploy + Smoke   (~6 min)
6. Production Deploy        (~5 min)
\`\`\`

Total: ~37 minutes gate to production. Parallelizing steps 1-3 brought it down to ~20 minutes.

## Zero-Downtime with Passenger

We run Ruby on Rails on Passenger + Nginx. The key to zero-downtime is Passenger's **rolling restart**:

\`\`\`bash
# Never do this in production:
service passenger restart  # ← kills all connections

# Do this instead:
passenger-config restart-app /path/to/app --ignore-passenger-not-running
\`\`\`

Passenger's phased restart spins up new workers before killing old ones. Combined with our load balancer's health checks (30s interval), users on old workers are naturally drained before they're terminated.

## Database Migrations Without Downtime

Rails migrations are the scariest part of any deploy. Our rules:

1. **Additive first** — add column in deploy N, populate data, add NOT NULL in deploy N+1
2. **Never lock tables** — use \`algorithm: :inplace, lock: :none\` for large tables
3. **Migration-first** — migrations run before app code is swapped

\`\`\`ruby
# Safe: runs online without table lock
add_column :users, :preferences, :jsonb, default: {}
add_index :users, :preferences, algorithm: :concurrently
\`\`\`

## What Broke (And How We Fixed It)

**Asset fingerprint mismatch**: Deployed new JS, old servers still cached old fingerprints → CloudFront purge added to pipeline.

**Sidekiq job version drift**: Jobs enqueued by old code ran on new workers with incompatible arguments → versioned job arguments + backward-compatible schemas.

**Rollback took 15 minutes**: Full redeploy to roll back. Fixed by keeping the previous Docker image tagged and scripting one-command rollback.

## Key Takeaways

- **Feature flags are your best friend** — ship code without enabling behavior
- **Smoke tests are non-negotiable** — 3 critical user journeys, automated, blocking
- **Rollback must be faster than deploy** — if it isn't, you'll hesitate to deploy
- **Monitor deploys as events** — correlate error rates with deploy timestamps in your metrics

The goal isn't zero incidents — it's fast recovery and zero user impact. With the right pipeline, deploying daily becomes boring. And boring is exactly what production should be.
    `.trim(),
  },
  {
    id: 'rails-performance',
    title: 'Cutting API Response Time by 35% in Rails',
    subtitle: 'N+1 queries, caching strategies, and finding the real bottlenecks',
    date: 'Apr 20, 2025',
    readTime: '7 min read',
    tags: ['Ruby on Rails', 'Performance', 'PostgreSQL'],
    excerpt:
      "Legacy Rails codebases have a way of accumulating performance debt invisibly. Here's a systematic approach to profiling, identifying real bottlenecks, and actually fixing them — with real numbers from production.",
    content: `
## The Starting Point

When I joined the TCS iON team, several API endpoints were consistently >800ms. Users on slow connections felt it. The first instinct — "let's add caching" — is almost always wrong. Profile first.

## Step 1: Profiling in Production (Safely)

We used **Skylight** for APM and **rack-mini-profiler** in staging. The golden rule: never guess where time is spent.

First finding: 40% of slow requests were doing **15+ database queries** for what should be a single-join response. Classic N+1.

\`\`\`ruby
# Before (N+1 hell):
@enrollments = Enrollment.where(user: current_user)
@enrollments.each { |e| e.course.title }  # 1 + N queries

# After:
@enrollments = Enrollment.includes(:course).where(user: current_user)
# 2 queries total
\`\`\`

Bullet Gem in development caught 30+ N+1 violations in the first pass.

## Step 2: Index Audit

After fixing N+1s, slow queries were still showing up in \`pg_stat_statements\`:

\`\`\`sql
SELECT * FROM exam_attempts
WHERE user_id = $1 AND status = 'completed'
ORDER BY completed_at DESC
LIMIT 10;
-- Seq scan on 2M rows → 340ms
\`\`\`

Adding a composite index:

\`\`\`sql
CREATE INDEX CONCURRENTLY idx_exam_attempts_user_status
ON exam_attempts (user_id, status, completed_at DESC);
-- Same query: 4ms
\`\`\`

## Step 3: Selective Caching

Only after fixing structural issues does caching make sense. We used **Russian Doll caching** with Rails' cache-digests:

\`\`\`ruby
# View fragment caching — auto-expires when model changes
<% cache [@course, @user] do %>
  <%= render 'course_card', course: @course %>
<% end %>
\`\`\`

For expensive aggregations (leaderboards, completion stats), we moved to **background job pre-computation** with Redis cache, invalidated on write.

## Results After 3 Sprints

| Endpoint | Before | After | Improvement |
|----------|--------|-------|-------------|
| Dashboard | 820ms | 310ms | 62% |
| Exam list | 540ms | 180ms | 67% |
| Profile | 380ms | 140ms | 63% |
| **Overall avg** | **580ms** | **210ms** | **64%** |

Reported improvement of ~35% was conservative — the real gains on specific bottlenecks were much larger.

## The Real Lesson

Performance work follows the 80/20 rule hard. The top 3 N+1 queries and 4 missing indexes accounted for ~70% of the total improvement. Spend your profiling time finding those 20% causes first.

And always measure before and after. Intuition about where slowness lives is almost always wrong.
    `.trim(),
  },
]
