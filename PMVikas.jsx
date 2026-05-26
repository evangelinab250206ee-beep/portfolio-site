'use client';

import React, { useState, useEffect } from 'react';
import './PMVikas.css';

// ==================== DUMMY DATA ====================
const MOTIVATIONAL_QUOTES = [
  "The only way to do great work is to love what you do.",
  "Success is not final, failure is not fatal.",
  "Don't watch the clock; do what it does. Keep going.",
  "Your limitation—it's only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Sometimes we're tested not to show our weaknesses, but to discover our strengths.",
];

const SAMPLE_ATTENDANCE = [
  { id: 1, subject: 'Data Structures', total: 32, attended: 28, month: 5, year: 2024 },
  { id: 2, subject: 'Web Development', total: 28, attended: 25, month: 5, year: 2024 },
  { id: 3, subject: 'Database Management', total: 24, attended: 20, month: 5, year: 2024 },
  { id: 4, subject: 'Machine Learning', total: 16, attended: 14, month: 5, year: 2024 },
];

const SAMPLE_PROJECTS = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Build a full-stack e-commerce platform with payment integration',
    deadline: '2024-06-30',
    status: 'in-progress',
    priority: 'high',
    progress: 65,
    team: ['You', 'Alice', 'Bob'],
    milestones: [
      { id: 1, title: 'Backend API Setup', completed: true },
      { id: 2, title: 'Frontend Development', completed: true },
      { id: 3, title: 'Payment Integration', completed: false },
      { id: 4, title: 'Testing & Deployment', completed: false },
    ],
  },
  {
    id: 2,
    title: 'AI Chatbot',
    description: 'Create an intelligent chatbot using NLP',
    deadline: '2024-07-15',
    status: 'not-started',
    priority: 'medium',
    progress: 0,
    team: ['You'],
    milestones: [],
  },
  {
    id: 3,
    title: 'Mobile App Design',
    description: 'Design a mobile application UI/UX',
    deadline: '2024-06-10',
    status: 'completed',
    priority: 'low',
    progress: 100,
    team: ['You', 'Charlie'],
    milestones: [],
  },
];

const SAMPLE_ASSIGNMENTS = [
  {
    id: 1,
    subject: 'Data Structures',
    title: 'Binary Search Tree Implementation',
    dueDate: '2024-06-15',
    priority: 'high',
    status: 'pending',
    notes: 'Include insert, delete, and traverse operations',
  },
  {
    id: 2,
    subject: 'Web Development',
    title: 'React Components Project',
    dueDate: '2024-06-20',
    priority: 'high',
    status: 'in-progress',
    notes: 'Create reusable components library',
  },
  {
    id: 3,
    subject: 'Database Management',
    title: 'SQL Optimization',
    dueDate: '2024-06-10',
    priority: 'medium',
    status: 'submitted',
    notes: 'Optimize queries for better performance',
  },
];

const SAMPLE_BLOG_POSTS = [
  {
    id: 1,
    title: 'My Journey Learning React',
    content: 'React has transformed the way I think about UI development...',
    category: 'Web Development',
    tags: ['React', 'JavaScript', 'Learning'],
    date: '2024-06-01',
    likes: 24,
    comments: 8,
    visibility: 'public',
  },
  {
    id: 2,
    title: 'Tips for Better Code Quality',
    content: 'Here are my top tips for writing clean, maintainable code...',
    category: 'Best Practices',
    tags: ['Code Quality', 'Tips'],
    date: '2024-05-28',
    likes: 18,
    comments: 5,
    visibility: 'public',
  },
];

// ==================== REUSABLE COMPONENTS ====================

// Card Component
const Card = ({ children, className = '', style = {}, ...props }) => (
  <div className={`card glass-morphism ${className}`} style={style} {...props}>
    {children}
  </div>
);

// Stats Card Component
const StatCard = ({ icon, label, value, trend, color }) => (
  <Card className="stat-card">
    <div className="stat-card-icon" style={{ background: `${color}20`, color }}>
      {icon}
    </div>
    <div className="stat-card-content">
      <div className="stat-card-label">{label}</div>
      <div className="stat-card-value">{value}</div>
      {trend && <div className="stat-card-trend">{trend}</div>}
    </div>
  </Card>
);

// Attendance Record Component
const AttendanceRecord = ({ record, onEdit, onDelete }) => {
  const percentage = (record.attended / record.total) * 100;
  let statusColor = '#10b981'; // Green
  if (percentage < 60) statusColor = '#ef4444'; // Red
  else if (percentage < 75) statusColor = '#f59e0b'; // Yellow

  return (
    <Card className="attendance-record">
      <div className="attendance-header">
        <div>
          <h4 className="attendance-subject">{record.subject}</h4>
          <p className="attendance-meta">Month: {record.month}, Year: {record.year}</p>
        </div>
        <div className="attendance-percentage" style={{ color: statusColor }}>
          {percentage.toFixed(1)}%
        </div>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percentage}%`, background: statusColor }}></div>
      </div>
      <div className="attendance-footer">
        <span className="attended-info">{record.attended}/{record.total} Classes</span>
        {percentage < 75 && (
          <span className="warning-badge">⚠️ Low Attendance</span>
        )}
      </div>
      <div className="record-actions">
        <button className="action-btn edit-btn" onClick={onEdit}>Edit</button>
        <button className="action-btn delete-btn" onClick={onDelete}>Delete</button>
      </div>
    </Card>
  );
};

// Project Card Component
const ProjectCard = ({ project, status, onClick }) => {
  const statusColors = {
    'not-started': '#6b7280',
    'in-progress': '#3b82f6',
    'completed': '#10b981',
  };

  const priorityColors = {
    high: '#ef4444',
    medium: '#f59e0b',
    low: '#10b981',
  };

  return (
    <Card className={`project-card ${status === 'selected' ? 'selected' : ''}`} onClick={onClick}>
      <div className="project-header">
        <h3 className="project-title">{project.title}</h3>
        <span
          className="priority-badge"
          style={{
            background: `${priorityColors[project.priority]}20`,
            color: priorityColors[project.priority],
          }}
        >
          {project.priority}
        </span>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="project-progress">
        <div className="progress-label">
          <span>Progress</span>
          <span>{project.progress}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${project.progress}%`, background: statusColors[project.status] }}
          ></div>
        </div>
      </div>
      <div className="project-footer">
        <div className="team-avatars">
          {project.team.slice(0, 3).map((member, idx) => (
            <div key={idx} className="avatar" title={member}>
              {member[0]}
            </div>
          ))}
          {project.team.length > 3 && <span className="more-members">+{project.team.length - 3}</span>}
        </div>
        <span className="deadline">{new Date(project.deadline).toLocaleDateString()}</span>
      </div>
    </Card>
  );
};

// Assignment Card Component
const AssignmentCard = ({ assignment, onStatusChange, onDelete }) => {
  const statusColors = {
    pending: '#f59e0b',
    'in-progress': '#3b82f6',
    submitted: '#10b981',
  };

  const isOverdue = new Date(assignment.dueDate) < new Date() && assignment.status !== 'submitted';

  return (
    <Card className={`assignment-card ${isOverdue ? 'overdue' : ''}`}>
      <div className="assignment-header">
        <div>
          <h4 className="assignment-title">{assignment.title}</h4>
          <p className="assignment-subject">{assignment.subject}</p>
        </div>
        <input
          type="checkbox"
          className="assignment-checkbox"
          checked={assignment.status === 'submitted'}
          onChange={() => onStatusChange(assignment.id)}
        />
      </div>
      <p className="assignment-notes">{assignment.notes}</p>
      <div className="assignment-footer">
        <div className="due-date">
          📅 {new Date(assignment.dueDate).toLocaleDateString()}
          {isOverdue && <span className="overdue-badge">Overdue!</span>}
        </div>
        <span
          className="priority-badge"
          style={{
            background:
              assignment.priority === 'high'
                ? '#ef444420'
                : assignment.priority === 'medium'
                  ? '#f59e0b20'
                  : '#10b98120',
            color:
              assignment.priority === 'high'
                ? '#ef4444'
                : assignment.priority === 'medium'
                  ? '#f59e0b'
                  : '#10b981',
          }}
        >
          {assignment.priority}
        </span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(assignment.id)}>
        Delete
      </button>
    </Card>
  );
};

// Blog Post Card Component
const BlogPostCard = ({ post, onEdit, onDelete }) => (
  <Card className="blog-card">
    <div className="blog-header">
      <h3 className="blog-title">{post.title}</h3>
      <span className="visibility-badge">{post.visibility}</span>
    </div>
    <p className="blog-category">{post.category}</p>
    <p className="blog-content">{post.content.substring(0, 100)}...</p>
    <div className="blog-tags">
      {post.tags.slice(0, 2).map((tag, idx) => (
        <span key={idx} className="tag">
          #{tag}
        </span>
      ))}
    </div>
    <div className="blog-footer">
      <div className="blog-stats">
        <span>❤️ {post.likes}</span>
        <span>💬 {post.comments}</span>
      </div>
      <div className="blog-actions">
        <button className="action-btn edit-btn" onClick={onEdit}>
          Edit
        </button>
        <button className="action-btn delete-btn" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  </Card>
);

// Pomodoro Timer Component
const PomodoroTimer = () => {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [workMode, setWorkMode] = useState(true);

  useEffect(() => {
    let interval;
    if (isRunning && time > 0) {
      interval = setInterval(() => setTime((t) => t - 1), 1000);
    } else if (time === 0) {
      setWorkMode(!workMode);
      setTime(workMode ? 5 * 60 : 25 * 60);
    }
    return () => clearInterval(interval);
  }, [isRunning, time, workMode]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <Card className="pomodoro-widget">
      <h4 className="widget-title">🍅 Pomodoro Timer</h4>
      <div className="pomodoro-display">{`${minutes}:${seconds.toString().padStart(2, '0')}`}</div>
      <div className="pomodoro-mode">{workMode ? 'Work Time' : 'Break Time'}</div>
      <button
        className="pomodoro-btn"
        onClick={() => setIsRunning(!isRunning)}
        style={{ background: isRunning ? '#ef4444' : '#3b82f6' }}
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
    </Card>
  );
};

// Streak Widget Component
const StreakWidget = ({ streak }) => (
  <Card className="streak-widget">
    <div className="streak-content">
      <span className="streak-icon">🔥</span>
      <div className="streak-info">
        <div className="streak-number">{streak}</div>
        <div className="streak-label">Day Streak</div>
      </div>
    </div>
  </Card>
);

// AI Assistant Widget Component
const AIAssistant = ({ isOpen, setIsOpen }) => (
  <div className={`ai-assistant ${isOpen ? 'open' : ''}`}>
    {isOpen && (
      <div className="ai-content">
        <h4>🤖 Study Assistant</h4>
        <p>Need help? I can help you organize your tasks, suggest study schedules, and more!</p>
        <input type="text" placeholder="Ask me anything..." className="ai-input" />
        <button className="ai-send-btn">Send</button>
      </div>
    )}
    <button className="ai-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
      💬
    </button>
  </div>
);

// Notification Toast Component
const NotificationToast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`notification-toast ${type}`}>
      {message}
    </div>
  );
};

// ==================== MAIN COMPONENT ====================

export default function PMVikasTracker() {
  // State Management
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiAssistantOpen, setAIAssistantOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: 'success' });

  // Data State
  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('pmVikas_attendance');
    return saved ? JSON.parse(saved) : SAMPLE_ATTENDANCE;
  });

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('pmVikas_projects');
    return saved ? JSON.parse(saved) : SAMPLE_PROJECTS;
  });

  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem('pmVikas_assignments');
    return saved ? JSON.parse(saved) : SAMPLE_ASSIGNMENTS;
  });

  const [blogPosts, setBlogPosts] = useState(() => {
    const saved = localStorage.getItem('pmVikas_blog');
    return saved ? JSON.parse(saved) : SAMPLE_BLOG_POSTS;
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedQuote, setSelectedQuote] = useState(
    MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]
  );

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('pmVikas_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('pmVikas_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('pmVikas_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('pmVikas_blog', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Helper Functions
  const showNotify = (message, type = 'success') => {
    setNotification({ message, type });
    setShowNotification(true);
  };

  const addAttendance = (data) => {
    setAttendance([...attendance, { ...data, id: Date.now() }]);
    showNotify('Attendance record added!');
  };

  const deleteAttendance = (id) => {
    setAttendance(attendance.filter((a) => a.id !== id));
    showNotify('Attendance record deleted!');
  };

  const addProject = (data) => {
    setProjects([...projects, { ...data, id: Date.now() }]);
    showNotify('Project added!');
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
    showNotify('Project deleted!');
  };

  const updateProjectStatus = (id, newStatus) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, status: newStatus } : p)));
  };

  const addAssignment = (data) => {
    setAssignments([...assignments, { ...data, id: Date.now() }]);
    showNotify('Assignment added!');
  };

  const updateAssignmentStatus = (id) => {
    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, status: a.status === 'submitted' ? 'pending' : 'submitted' } : a
      )
    );
  };

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter((a) => a.id !== id));
    showNotify('Assignment deleted!');
  };

  const addBlogPost = (data) => {
    setBlogPosts([...blogPosts, { ...data, id: Date.now(), date: new Date().toISOString().split('T')[0], likes: 0, comments: 0 }]);
    showNotify('Blog post published!');
  };

  const deleteBlogPost = (id) => {
    setBlogPosts(blogPosts.filter((p) => p.id !== id));
    showNotify('Blog post deleted!');
  };

  // Calculations
  const avgAttendance = attendance.length
    ? Math.round(
      attendance.reduce((sum, a) => sum + (a.attended / a.total) * 100, 0) / attendance.length
    )
    : 0;

  const pendingAssignments = assignments.filter((a) => a.status === 'pending').length;
  const activeProjects = projects.filter((p) => p.status === 'in-progress').length;
  const upcomingDeadlines = assignments.filter((a) => new Date(a.dueDate) > new Date()).length;

  return (
    <div className={`pm-vikas-container ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Header */}
      <header className="pm-header">
        <div className="header-left">
          <h1 className="logo">📊 PM Vikas Tracker</h1>
          <p className="tagline">Your Academic Productivity Hub</p>
        </div>
        <div className="header-right">
          <input
            type="text"
            placeholder="Search..."
            className="search-bar"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <div className="profile-avatar">👤</div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <nav className="sidebar">
        <div className="nav-section">
          <button
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📈 Dashboard
          </button>
          <button
            className={`nav-item ${activeTab === 'attendance' ? 'active' : ''}`}
            onClick={() => setActiveTab('attendance')}
          >
            📚 Attendance
          </button>
          <button
            className={`nav-item ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            🎯 Projects
          </button>
          <button
            className={`nav-item ${activeTab === 'assignments' ? 'active' : ''}`}
            onClick={() => setActiveTab('assignments')}
          >
            ✅ Assignments
          </button>
          <button
            className={`nav-item ${activeTab === 'blog' ? 'active' : ''}`}
            onClick={() => setActiveTab('blog')}
          >
            ✍️ Blog
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <section className="tab-section">
            <h2 className="section-title">Dashboard</h2>

            {/* Stats Grid */}
            <div className="stats-grid">
              <StatCard
                icon="📚"
                label="Average Attendance"
                value={`${avgAttendance}%`}
                color="#3b82f6"
              />
              <StatCard
                icon="⏰"
                label="Pending Assignments"
                value={pendingAssignments}
                color="#f59e0b"
              />
              <StatCard
                icon="🎯"
                label="Active Projects"
                value={activeProjects}
                color="#10b981"
              />
              <StatCard
                icon="📅"
                label="Upcoming Deadlines"
                value={upcomingDeadlines}
                color="#8b5cf6"
              />
            </div>

            {/* Widgets Row */}
            <div className="widgets-row">
              <PomodoroTimer />
              <StreakWidget streak={12} />
              <Card className="quote-widget">
                <h4 className="widget-title">💡 Daily Motivation</h4>
                <p className="quote-text">"{selectedQuote}"</p>
                <button
                  className="refresh-btn"
                  onClick={() =>
                    setSelectedQuote(
                      MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]
                    )
                  }
                >
                  New Quote
                </button>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="recent-activity">
              <h3 className="card-title">Recent Activity</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <span className="activity-icon">✅</span>
                  <span>Completed React Components Project</span>
                  <span className="activity-time">2 hours ago</span>
                </div>
                <div className="activity-item">
                  <span className="activity-icon">📝</span>
                  <span>Published blog post on Web Development</span>
                  <span className="activity-time">1 day ago</span>
                </div>
                <div className="activity-item">
                  <span className="activity-icon">🎯</span>
                  <span>Started E-Commerce Platform project</span>
                  <span className="activity-time">3 days ago</span>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <section className="tab-section">
            <h2 className="section-title">Attendance Tracker</h2>
            <div className="section-actions">
              <button className="primary-btn" onClick={() => {
                const subject = prompt('Enter subject name:');
                const total = prompt('Enter total classes:');
                const attended = prompt('Enter attended classes:');
                if (subject && total && attended) {
                  addAttendance({
                    subject,
                    total: parseInt(total),
                    attended: parseInt(attended),
                    month: new Date().getMonth() + 1,
                    year: new Date().getFullYear(),
                  });
                }
              }}>
                + Add Attendance
              </button>
            </div>
            <div className="cards-grid">
              {attendance.map((record) => (
                <AttendanceRecord
                  key={record.id}
                  record={record}
                  onEdit={() => showNotify('Edit feature coming soon!')}
                  onDelete={() => deleteAttendance(record.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <section className="tab-section">
            <h2 className="section-title">Projects Tracker</h2>
            <div className="section-actions">
              <button className="primary-btn" onClick={() => {
                const title = prompt('Project title:');
                const description = prompt('Project description:');
                if (title && description) {
                  addProject({
                    title,
                    description,
                    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    status: 'not-started',
                    priority: 'medium',
                    progress: 0,
                    team: ['You'],
                    milestones: [],
                  });
                }
              }}>
                + New Project
              </button>
            </div>
            <div className="kanban-board">
              {['not-started', 'in-progress', 'completed'].map((status) => (
                <div key={status} className="kanban-column">
                  <h3 className="kanban-title">
                    {status === 'not-started'
                      ? '📋 To Do'
                      : status === 'in-progress'
                        ? '⚙️ In Progress'
                        : '✅ Completed'}
                  </h3>
                  <div className="kanban-cards">
                    {projects
                      .filter((p) => p.status === status)
                      .map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          status={selectedProject?.id === project.id ? 'selected' : ''}
                          onClick={() => setSelectedProject(project)}
                        />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <section className="tab-section">
            <h2 className="section-title">Assignments Tracker</h2>
            <div className="section-actions">
              <button className="primary-btn" onClick={() => {
                const subject = prompt('Subject:');
                const title = prompt('Assignment title:');
                if (subject && title) {
                  addAssignment({
                    subject,
                    title,
                    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    priority: 'medium',
                    status: 'pending',
                    notes: '',
                  });
                }
              }}>
                + Add Assignment
              </button>
            </div>
            <div className="assignments-grid">
              {assignments
                .filter((a) =>
                  searchQuery === '' ||
                  a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  a.subject.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((assignment) => (
                  <AssignmentCard
                    key={assignment.id}
                    assignment={assignment}
                    onStatusChange={updateAssignmentStatus}
                    onDelete={deleteAssignment}
                  />
                ))}
            </div>
          </section>
        )}

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <section className="tab-section">
            <h2 className="section-title">Blog & Notes</h2>
            <div className="section-actions">
              <button className="primary-btn" onClick={() => {
                const title = prompt('Blog title:');
                const content = prompt('Blog content:');
                const category = prompt('Category:');
                if (title && content) {
                  addBlogPost({
                    title,
                    content,
                    category: category || 'General',
                    tags: ['learning'],
                    visibility: 'public',
                  });
                }
              }}>
                + Write Post
              </button>
            </div>
            <div className="blog-grid">
              {blogPosts
                .filter((p) =>
                  searchQuery === '' || p.title.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((post) => (
                  <BlogPostCard
                    key={post.id}
                    post={post}
                    onEdit={() => showNotify('Edit feature coming soon!')}
                    onDelete={() => deleteBlogPost(post.id)}
                  />
                ))}
            </div>
          </section>
        )}
      </main>

      {/* AI Assistant */}
      <AIAssistant isOpen={aiAssistantOpen} setIsOpen={setAIAssistantOpen} />

      {/* Notification */}
      {showNotification && (
        <NotificationToast
          message={notification.message}
          type={notification.type}
          onClose={() => setShowNotification(false)}
        />
      )}
    </div>
  );
}
