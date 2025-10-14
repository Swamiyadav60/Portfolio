const { useState, useEffect, useContext, createContext } = React;

// Theme Context
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Check for saved theme preference or default to 'light'
    const savedTheme = 'light'; // Can't use localStorage in sandbox
    setTheme(savedTheme);
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    React.createElement(ThemeContext.Provider, { value: { theme, toggleTheme } }, children)
  );
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Portfolio data
const portfolioData = {
  personal: {
    name: "Swami Yadav",
    title: "Computer Science Student",
    subtitle: "AI & Data Science Undergraduate",
    age: 19,
    location: "Hyderabad, TS",
    phone: "+91-9381222634",
    email: "swamiyadav60@gmail.com",
    linkedin: "https://linkedin.com/in/swamiyadav",
    github: "https://github.com/Swamiyadav60",
    resumeLink: "#resume" // Update with actual resume link when available
  },
  about: {
    description: "Motivated and detail-oriented AI & Data Science undergraduate skilled in Python, React, and Flutter, seeking an Internship to apply real-world problem-solving, automation, and development skills in a professional environment. Passionate about developing efficient, user-centric applications that create meaningful social impact."
  },
  education: {
    degree: "B.Tech in Artificial Intelligence & Data Science (AI&DS)",
    college: "J.B.Institute of Engineering Technology, Hyderabad",
    period: "2024-Present"
  },
  skills: {
    languages: ["Python", "JavaScript", "Dart", "HTML", "CSS"],
    frameworks: ["React.js", "Flutter"],
    databases: ["MySQL", "MongoDB", "Firebase"],
    tools: ["GitHub", "VS Code", "Android Studio", "Vercel", "Netlify", "Figma"],
    core_areas: ["Web Development", "Data Handling", "Automation", "AI Applications"]
  },
  projects: [
    {
      name: "Med_Pathway",
      emoji: "⚕️",
      description: "Healthcare Reminder Platform",
      tech: "React",
      details: "Healthcare web with virtual assistant, streak tracking, and accessible UI for patients. Features medicine reminders, custom alerts, and progress dashboards.",
      tech_stack: ["React", "CSS", "Context API", "Netlify/Vercel"],
      category: "healthcare",
      liveLink: "#", // Add your live demo link
      githubLink: "https://github.com/swamiyadav" // Add your GitHub repo link
    },
    {
      name: "Sehat_Connect",
      emoji: "🏥",
      description: "Medical Dashboard for Hospitals",
      tech: "React",
      details: "Responsive hospital system with patient modules, appointments, dark mode. Includes interactive charts, real-time notifications, modern analytics dashboard.",
      tech_stack: ["React.js", "Recharts", "Lucide React", "React Router DOM"],
      category: "healthcare",
      liveLink: "https://sehat-connect-mu.vercel.app/",
      githubLink: "https://github.com/Swamiyadav60/Sehat-Connect"
    },
    {
      name: "FoodieGo",
      emoji: "🍔",
      description: "Food Delivery App",
      tech: "Flutter, Firebase",
      details: "Created a dual app system (Customer & Delivery) with live tracking, order updates. Implemented Firebase Cloud Firestore for backend, notifications.",
      tech_stack: ["Flutter", "Firebase", "Cloud Firestore"],
      category: "mobile-app",
      liveLink: "#",
      githubLink: "https://github.com/Swamiyadav60/FoodieGo_app"
    },
    {
      name: "Hydrascan Web Dashboard",
      emoji: "💧",
      description: "Data Visualization Dashboard",
      tech: "HTML, CSS, JS",
      details: "Developed a responsive dashboard for data visualization and system monitoring. Implemented real-time data cards and interactive charts, deployed via Netlify.",
      tech_stack: ["HTML", "CSS", "JavaScript", "Netlify"],
      category: "dashboard",
      liveLink: "https://hydrascan-dashboard.netlify.app/",
      githubLink: "https://github.com/Swamiyadav60/Hydrascan_web_dashboard"
    }
  ],
  achievements: [
    "Participated in 3 Hackathons: JBIET, MGIT, and VJIT",
    "Completed multiple full-stack projects integrating real-time data and Firebase backend",
    "Active participant on Unstop hackathons and coding challenges",
    "Self-learned React, Flutter, and Firebase integration through independent projects",
    "Strong interest in Python automation, healthcare tech, and data-driven systems"
  ],
  strengths: [
    "Quick learner with real-world project experience",
    "Excellent teamwork, adaptability, and commitment to learning",
    "Dedicated to creating impactful, scalable digital solutions"
  ]
};

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom > 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  return React.createElement('header', { className: 'header' },
    React.createElement('nav', { className: 'nav' },
      React.createElement('a', {
        href: '#',
        className: 'nav-logo',
        onClick: (e) => {
          e.preventDefault();
          scrollToSection('hero');
        }
      }, 'S. Swami Yadav'),
      
      React.createElement('ul', {
        className: `nav-menu ${isMenuOpen ? 'open' : ''}`
      }, navItems.map(item =>
        React.createElement('li', { key: item.id },
          React.createElement('a', {
            href: `#${item.id}`,
            className: `nav-link ${activeSection === item.id ? 'active' : ''}`,
            onClick: (e) => {
              e.preventDefault();
              scrollToSection(item.id);
            }
          }, item.label)
        )
      )),
      
      React.createElement('div', { className: 'nav-controls' },
        React.createElement('button', {
          className: 'theme-toggle',
          onClick: toggleTheme,
          'aria-label': `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`
        }, theme === 'light' ? '🌙' : '☀︎'),
        
        React.createElement('button', {
          className: 'mobile-menu-toggle',
          onClick: () => setIsMenuOpen(!isMenuOpen),
          'aria-label': 'Toggle mobile menu'
        }, isMenuOpen ? '✕' : '☰')
      )
    )
  );
};

// Hero Section Component
const HeroSection = () => {
  const { personal } = portfolioData;
  
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };
  
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const downloadResume = () => {
    // For now, this will show an alert. Replace with actual resume download
    alert('Resume download will be available soon! Please contact me at ' + personal.email);
    // When you have a resume PDF, use this:
    // window.open(personal.resumeLink, '_blank');
  };

  return React.createElement('section', { id: 'hero', className: 'section hero' },
    React.createElement('div', { className: 'hero-particles' }),
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'hero-content' },
        React.createElement('div', { className: 'hero-badge' }, 'Welcome to my portfolio'),
        React.createElement('h1', { className: 'hero-title' }, personal.name),
        React.createElement('h2', { className: 'hero-subtitle' }, personal.subtitle),
        React.createElement('p', { className: 'hero-description' }, 
          'Healthcare Technology Developer | React & Flutter Specialist'
        ),
        React.createElement('div', { className: 'hero-location' },
          React.createElement('span', null, '📌'),
          React.createElement('span', null, personal.location)
        ),
        React.createElement('div', { className: 'hero-buttons' },
          React.createElement('button', {
            className: 'btn btn--primary',
            onClick: scrollToProjects
          },
            React.createElement('span', null, '🚀'),
            React.createElement('span', null, 'View Projects')
          ),
          React.createElement('button', {
            className: 'btn btn--outline',
            onClick: downloadResume
          },
            React.createElement('span', null, '📄'),
            React.createElement('span', null, 'Download Resume')
          ),
          React.createElement('button', {
            className: 'btn btn--outline',
            onClick: scrollToContact
          },
            React.createElement('span', null, '💬'),
            React.createElement('span', null, 'Get In Touch')
          )
        )
      )
    )
  );
};

// About Section Component
const AboutSection = () => {
  const { about, education, personal } = portfolioData;

  return React.createElement('section', { id: 'about', className: 'section about' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'about-content' },
        React.createElement('div', { className: 'about-text' },
          React.createElement('h2', null, 'About Me'),
          React.createElement('p', null, about.description),
          React.createElement('p', null, 
            'Currently pursuing my ', React.createElement('strong', null, education.degree), 
            ' at ', React.createElement('strong', null, education.college), 
            '. I\'m passionate about creating technology solutions that make a positive impact on healthcare and society.'
          )
        ),
        React.createElement('div', { className: 'about-info' },
          React.createElement('div', { className: 'info-item' },
            React.createElement('span', { className: 'info-label' }, '🎓 Education:'),
            React.createElement('span', { className: 'info-value' }, education.degree)
          ),
          React.createElement('div', { className: 'info-item' },
            React.createElement('span', { className: 'info-label' }, '🏫 College:'),
            React.createElement('span', { className: 'info-value' }, education.college)
          ),
          React.createElement('div', { className: 'info-item' },
            React.createElement('span', { className: 'info-label' }, '📅 Period:'),
            React.createElement('span', { className: 'info-value' }, education.period)
          ),
          React.createElement('div', { className: 'info-item' },
            React.createElement('span', { className: 'info-label' }, '📧 Email:'),
            React.createElement('span', { className: 'info-value' }, personal.email)
          ),
          React.createElement('div', { className: 'info-item' },
            React.createElement('span', { className: 'info-label' }, '📱 Phone:'),
            React.createElement('span', { className: 'info-value' }, personal.phone)
          )
        )
      )
    )
  );
};

// Skills Section Component
const SkillsSection = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: '💻 Programming Languages',
      skills: skills.languages,
      icon: '💻'
    },
    {
      title: '⚛️ Frameworks & Libraries',
      skills: skills.frameworks,
      icon: '⚛️'
    },
    {
      title: 'Databases',
      skills: skills.databases,
      icon: '🗄️'
    },
    {
      title: 'Tools & Platforms',
      skills: skills.tools,
      icon: '🛠️'
    },
    {
      title: '🎯 Core Areas',
      skills: skills.core_areas,
      icon: '🎯'
    }
  ];

  return React.createElement('section', { id: 'skills', className: 'section' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'section-header' },
        React.createElement('h2', null, 'Skills & Expertise'),
        React.createElement('p', null, 'Technologies and tools I work with to build amazing applications')
      ),
      React.createElement('div', { className: 'skills-grid' },
        skillCategories.map((category, index) =>
          React.createElement('div', {
            key: index,
            className: 'skill-category'
          },
            React.createElement('h3', null,
              React.createElement('span', null, category.icon),
              React.createElement('span', null, category.title.replace(/^.{2}\s/, ''))
            ),
            React.createElement('div', { className: 'skill-tags' },
              category.skills.map((skill, skillIndex) =>
                React.createElement('span', {
                  key: skillIndex,
                  className: 'skill-tag'
                }, skill)
              )
            )
          )
        )
      )
    )
  );
};

// Projects Section Component
const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const { projects } = portfolioData;

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'healthcare', label: '🏥 Healthcare' },
    { id: 'mobile-app', label: '📱 Mobile Apps' },
    { id: 'dashboard', label: '📊 Dashboards' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getTechTagColor = (tech) => {
    const colors = {
      'React': 'var(--color-bg-1)',
      'React.js': 'var(--color-bg-1)',
      'Flutter': 'var(--color-bg-2)',
      'Firebase': 'var(--color-bg-3)',
      'JavaScript': 'var(--color-bg-4)',
      'HTML': 'var(--color-bg-5)',
      'CSS': 'var(--color-bg-6)',
      'Python': 'var(--color-bg-7)',
      'MongoDB': 'var(--color-bg-8)'
    };
    return colors[tech] || 'var(--color-bg-1)';
  };

  return React.createElement('section', { id: 'projects', className: 'section projects' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'section-header' },
        React.createElement('h2', null, 'Featured Projects'),
        React.createElement('p', null, 'Showcasing my work in healthcare technology, mobile development, and web applications')
      ),
      React.createElement('div', { className: 'project-filters' },
        categories.map(category =>
          React.createElement('button', {
            key: category.id,
            className: `filter-btn ${activeFilter === category.id ? 'active' : ''}`,
            onClick: () => setActiveFilter(category.id)
          }, category.label)
        )
      ),
      React.createElement('div', { className: 'projects-grid' },
        filteredProjects.map((project, index) =>
          React.createElement('div', {
            key: index,
            className: 'project-card'
          },
            React.createElement('div', { className: 'project-header' },
              React.createElement('div', { className: 'project-emoji' }, project.emoji),
              React.createElement('div', { className: 'project-info' },
                React.createElement('h3', null, project.name),
                React.createElement('p', { className: 'project-description' }, project.description),
                React.createElement('span', { className: 'project-category' }, project.category.replace('-', ' '))
              )
            ),
            React.createElement('div', { className: 'project-body' },
              React.createElement('p', null, project.details),
              React.createElement('div', { className: 'project-tech' },
                project.tech_stack.map((tech, techIndex) =>
                  React.createElement('span', {
                    key: techIndex,
                    className: 'tech-tag',
                    style: { backgroundColor: getTechTagColor(tech) }
                  }, tech)
                )
              ),
              React.createElement('div', { className: 'project-actions' },
                React.createElement('a', {
                  href: project.liveLink,
                  className: 'btn btn--primary btn--small',
                  target: project.liveLink !== '#' ? '_blank' : undefined,
                  rel: project.liveLink !== '#' ? 'noopener noreferrer' : undefined,
                  onClick: (e) => {
                    if (project.liveLink === '#') {
                      e.preventDefault();
                      alert('Live demo coming soon!');
                    }
                  }
                },
                  React.createElement('span', null, '🚀'),
                  React.createElement('span', null, 'Live Demo')
                ),
                React.createElement('a', {
                  href: project.githubLink,
                  className: 'btn btn--secondary btn--small',
                  target: '_blank',
                  rel: 'noopener noreferrer'
                },
                  React.createElement('span', null, '💻'),
                  React.createElement('span', null, 'View Code')
                )
              )
            )
          )
        )
      )
    )
  );
};

// Achievements Section Component
const AchievementsSection = () => {
  const { achievements } = portfolioData;

  const achievementIcons = ['🏆', '🎯', '💡', '🚀', '⭐'];

  return React.createElement('section', { id: 'achievements', className: 'section' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'section-header' },
        React.createElement('h2', null, 'Achievements & Recognition'),
        React.createElement('p', null, 'Milestones and accomplishments in my journey as a developer')
      ),
      React.createElement('div', { className: 'achievements-grid' },
        achievements.map((achievement, index) =>
          React.createElement('div', {
            key: index,
            className: 'achievement-item'
          },
            React.createElement('div', { className: 'achievement-icon' }, 
              achievementIcons[index % achievementIcons.length]
            ),
            React.createElement('div', { className: 'achievement-content' },
              React.createElement('p', null, achievement)
            )
          )
        )
      )
    )
  );
};

// Contact Section Component
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { personal } = portfolioData;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactItems = [
    {
      icon: '🖂',
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`
    },
    {
      icon: '📞',
      label: 'Phone',
      value: personal.phone,
      href: `tel:${personal.phone}`
    },
    {
      icon: '📌',
      label: 'Location',
      value: personal.location,
      href: null
    }
  ];

  return React.createElement('section', { id: 'contact', className: 'section contact' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'section-header' },
        React.createElement('h2', null, 'Get In Touch'),
        React.createElement('p', null, 'Let\'s discuss opportunities and build something amazing together')
      ),
      React.createElement('div', { className: 'contact-content' },
        React.createElement('div', { className: 'contact-info' },
          React.createElement('h3', null, 'Contact Information'),
          contactItems.map((item, index) =>
            React.createElement('div', {
              key: index,
              className: 'contact-item'
            },
              React.createElement('span', { className: 'contact-icon' }, item.icon),
              item.href 
                ? React.createElement('a', {
                    href: item.href,
                    className: 'contact-text',
                    target: item.href.startsWith('http') ? '_blank' : undefined,
                    rel: item.href.startsWith('http') ? 'noopener noreferrer' : undefined
                  }, item.value)
                : React.createElement('span', { className: 'contact-text' }, item.value)
            )
          ),
          React.createElement('div', { className: 'social-links' },
            React.createElement('a', {
              href: personal.linkedin,
              className: 'social-link',
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': 'LinkedIn Profile'
            }, '🇮🇳'),
            React.createElement('a', {
              href: personal.github,
              className: 'social-link',
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': 'GitHub Profile'
            }, '👨🏻‍💻'),
            React.createElement('a', {
              href: `mailto:${personal.email}`,
              className: 'social-link',
              'aria-label': 'Send Email'
            }, '🖂')
          )
        ),
        React.createElement('form', {
          className: 'contact-form',
          onSubmit: handleSubmit
        },
          React.createElement('div', { className: 'form-group' },
            React.createElement('label', { htmlFor: 'name', className: 'form-label' }, 'Name *'),
            React.createElement('input', {
              type: 'text',
              id: 'name',
              name: 'name',
              className: 'form-control',
              value: formData.name,
              onChange: handleInputChange,
              required: true,
              placeholder: 'Your full name'
            })
          ),
          React.createElement('div', { className: 'form-group' },
            React.createElement('label', { htmlFor: 'email', className: 'form-label' }, 'Email *'),
            React.createElement('input', {
              type: 'email',
              id: 'email',
              name: 'email',
              className: 'form-control',
              value: formData.email,
              onChange: handleInputChange,
              required: true,
              placeholder: 'your.email@example.com'
            })
          ),
          React.createElement('div', { className: 'form-group' },
            React.createElement('label', { htmlFor: 'subject', className: 'form-label' }, 'Subject *'),
            React.createElement('input', {
              type: 'text',
              id: 'subject',
              name: 'subject',
              className: 'form-control',
              value: formData.subject,
              onChange: handleInputChange,
              required: true,
              placeholder: 'What is this about?'
            })
          ),
          React.createElement('div', { className: 'form-group' },
            React.createElement('label', { htmlFor: 'message', className: 'form-label' }, 'Message *'),
            React.createElement('textarea', {
              id: 'message',
              name: 'message',
              className: 'form-control',
              value: formData.message,
              onChange: handleInputChange,
              required: true,
              placeholder: 'Tell me about your project or opportunity...'
            })
          ),
          React.createElement('button', {
            type: 'submit',
            className: `btn btn--primary ${isSubmitting ? 'loading' : ''}`,
            disabled: isSubmitting
          },
            React.createElement('span', null, isSubmitting ? '⏳' : '🚀'),
            React.createElement('span', null, isSubmitting ? 'Sending...' : 'Send Message')
          )
        )
      )
    )
  );
};

// Footer Component
const Footer = () => {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return React.createElement('footer', { className: 'footer' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'footer-content' },
        React.createElement('p', { className: 'footer-text' },
          `© ${currentYear} ${personal.name}. Built with ❤️.`
        ),
        React.createElement('div', { className: 'footer-social' },
          React.createElement('a', {
            href: personal.linkedin,
            className: 'social-link',
            target: '_blank',
            rel: 'noopener noreferrer',
            'aria-label': 'LinkedIn'
          }, '🇮🇳'),
          React.createElement('a', {
            href: personal.github,
            className: 'social-link',
            target: '_blank',
            rel: 'noopener noreferrer',
            'aria-label': 'GitHub'
          }, '👨🏻‍💻')
        )
      )
    )
  );
};

// Main App Component
const App = () => {
  useEffect(() => {
    // Add scroll animation observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return React.createElement(ThemeProvider, null,
    React.createElement('div', { className: 'portfolio-container' },
      React.createElement(Header),
      React.createElement('main', { className: 'main-content' },
        React.createElement(HeroSection),
        React.createElement(AboutSection),
        React.createElement(SkillsSection),
        React.createElement(ProjectsSection),
        React.createElement(AchievementsSection),
        React.createElement(ContactSection)
      ),
      React.createElement(Footer)
    )
  );
};

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));