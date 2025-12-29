import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', handleResize);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in').forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const theme = {
    bg: isDark ? '#0E0E0E' : '#FAFAFA',
    bgGradient: isDark
      ? 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.04), transparent 40%)'
      : 'radial-gradient(circle at 20% 20%, rgba(0,0,0,0.04), transparent 40%)',
    textPrimary: isDark ? '#F5F5F5' : '#111111',
    textSecondary: isDark ? '#B3B3B3' : '#555555',
    accent: isDark ? '#EAEAEA' : '#333333',
    border: isDark ? '#2A2A2A' : '#E0E0E0',
    badgeBg: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
    badgeText: isDark ? '#F5F5F5' : '#111111',
  };

  const projects = [
    {
      title: 'InterviewAce',
      desc: 'Prepare, Practice, and Succeed with AI-Powered Interview Training.',
      tech: 'HTML · CSS · JavaScript',
      category: 'Full-Stack Development',
      image: 'src/img/interviewace.png',
      link:'https://interview-ace-sepia.vercel.app/',
    },
    {
      title: 'Personal Banking App',
      desc: 'A console-based banking system focusing on logic, OOP, and data handling using SQLite.',
      tech: 'Python, SQLite',
      category: 'Backend Development',
      image: 'src/img/banking.png',
      link:'https://github.com/justineberinacruz001/banking-system',
    },
    {
      title: 'Hero`s Journey',
      desc: 'Complete Tasks • Earn Rewards • Control Your Gaming.',
      tech: 'React · Vite · Tailwind · Node.js · JavaScript',
      category: 'Frontend Development',
      image: 'src/img/hero.png',
      link: 'https://hero-s-journey-2k25.vercel.app/',
    },
  ];

  return (
    <div style={{ 
      backgroundColor: theme.bg,
      backgroundImage: theme.bgGradient,
      color: theme.textPrimary,
      minHeight: '100vh',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      transition: 'background-color 0.3s ease, color 0.3s ease'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      
      <button
        onClick={() => setIsDark(!isDark)}
        style={{
          position: 'fixed',
          top: '2rem',
          right: '2rem',
          background: 'transparent',
          border: `1px solid ${theme.border}`,
          borderRadius: '50%',
          width: '44px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: theme.textPrimary,
          zIndex: 1000,
          transition: 'opacity 0.2s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
        onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div style={{ 
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 2rem',
      }}>
        <aside style={{
          position: isMobile ? 'relative' : 'sticky',
          top: '0',
          width: isMobile ? '100%' : '320px',
          height: isMobile ? 'auto' : '100vh',
          padding: '4rem 3rem',
          display: 'flex',
          flexDirection: 'column',
          borderRight: isMobile ? 'none' : `1px solid ${theme.border}`,
          borderBottom: isMobile ? `1px solid ${theme.border}` : 'none',
        }}>
          <div style={{ marginBottom: '3rem' }}>
            <h1 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: '3rem',
              lineHeight: '1.1',
              marginBottom: '0.5rem',
              fontWeight: '400',
            }}>
              Justine Cruz
            </h1>
            <p style={{ 
              fontSize: '1rem', 
              color: theme.textSecondary,
              marginBottom: '0.25rem',
            }}>
              Front-End Developer
            </p>
            <p style={{ 
              fontSize: '0.875rem', 
              color: theme.textSecondary,
            }}>
              PH / Remote
            </p>
          </div>

          <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', flex: '1' }}>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Projects', 'Skills', 'About', 'Contact'].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    style={{
                      color: theme.textPrimary,
                      textDecoration: 'none',
                      fontSize: '0.9375rem',
                      position: 'relative',
                      display: 'inline-block',
                      width: 'fit-content',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.textDecoration = 'none';
                    }}
                  >
                    {link}
                  </a>
                ))}
              </nav>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { name: 'GitHub', url: 'https://github.com/justineberinacruz001' },
                  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/justine-b-cruz-2k25' },
                  { name: 'Resume', url: '#' }
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target={link.url !== '#' ? '_blank' : '_self'}
                    rel={link.url !== '#' ? 'noopener noreferrer' : undefined}
                    style={{
                      color: theme.textPrimary,
                      textDecoration: 'none',
                      fontSize: '0.9375rem',
                      position: 'relative',
                      display: 'inline-block',
                      width: 'fit-content',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.textDecoration = 'none';
                    }}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div style={{
              width: '140px',
              height: '280px',
              borderRadius: '70px',
              backgroundColor: theme.border,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0,
            }}>
              <img 
                src="src/img/profile2.jpeg" 
                alt="Justine Cruz"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        </aside>

        <main style={{
          flex: 1,
          padding: isMobile ? '3rem 0' : '4rem 0 4rem 4rem',
          maxWidth: '900px',
        }}>
          <section className="fade-in" style={{ marginBottom: '6rem' }}>
            <p style={{
              fontSize: '1.125rem',
              lineHeight: '1.7',
              color: theme.textPrimary,
            }}>
              Thank you for taking time checking on my portfolio. I really hope you enjoy exploring it as much as i enjoyed building it.
            </p>
          </section>

          <section id="projects" className="fade-in" style={{ marginBottom: '6rem' }}>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: '2rem',
              marginBottom: '3rem',
              fontWeight: '400',
              position: 'relative',
              paddingBottom: '10px',
            }}>
              Selected Work
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                backgroundColor: theme.textPrimary,
              }} />
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
              {projects.map((project, i) => (
                <article
                  key={i}
                  style={{
                    borderBottom: `1px solid ${theme.border}`,
                    paddingBottom: '3rem',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = isDark
                      ? '0 20px 40px rgba(0,0,0,0.4)'
                      : '0 20px 40px rgba(0,0,0,0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div 
                    style={{
                      position: 'relative',
                      width: '100%',
                      marginBottom: '1.5rem',
                      borderRadius: '4px',
                      overflow: 'hidden',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.querySelector('img').style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                    }}
                  >
                    <img 
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: 'auto',
                        aspectRatio: '16/9',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.4s ease',
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      backgroundColor: theme.badgeBg,
                      color: theme.badgeText,
                      padding: '0.4rem 0.875rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      letterSpacing: '0.5px',
                      backdropFilter: 'blur(8px)',
                    }}>
                      {project.category}
                    </div>
                  </div>
                  
                  <h3 style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: '1.5rem',
                    marginBottom: '0.75rem',
                    fontWeight: '400',
                  }}>
                    {project.title}
                  </h3>
                  <p style={{
                    color: theme.textPrimary,
                    fontSize: '1rem',
                    lineHeight: '1.6',
                    marginBottom: '0.75rem',
                  }}>
                    {project.desc}
                  </p>
                  <p style={{
                    color: theme.textSecondary,
                    fontSize: '0.875rem',
                    marginBottom: '1rem',
                  }}>
                    {project.tech}
                  </p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: theme.textPrimary,
                        textDecoration: 'none',
                        fontSize: '0.9375rem',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                      → View project
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="fade-in" style={{ marginBottom: '6rem' }}>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: '2rem',
              marginBottom: '2rem',
              fontWeight: '400',
              position: 'relative',
              paddingBottom: '10px',
            }}>
              Skills
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                backgroundColor: theme.textPrimary,
              }} />
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { label: 'Frontend', items: 'HTML5, CSS3, JavaScript, React, Vite, Tailwind' },
                { label: 'Backend', items: 'PHP, Laravel, Node.js, C++, Python' },
                { label: 'Database', items: 'MySQL' },
                { label: 'Tools', items: 'Git, GitHub, VS Code, Vercel' },
                { label: 'Currently Learning', items: 'React, UI/UX fundamentals' },
              ].map((group, i) => (
                <div key={i}>
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    marginBottom: '0.5rem',
                    color: theme.textPrimary,
                  }}>
                    {group.label}
                  </h3>
                  <p style={{ color: theme.textSecondary, fontSize: '0.9375rem' }}>
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="about" className="fade-in" style={{ marginBottom: '6rem' }}>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: '2rem',
              marginBottom: '2rem',
              fontWeight: '400',
              position: 'relative',
              paddingBottom: '10px',
            }}>
              About
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                backgroundColor: theme.textPrimary,
              }} />
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{
                fontSize: '1rem',
                lineHeight: '1.7',
                color: theme.textPrimary,
              }}>
                I started learning programming by building small projects and experimenting with ideas. Over time, I became more interested in front-end development, especially how structure, spacing, and small details affect usability.
              </p>
              <p style={{
                fontSize: '1rem',
                lineHeight: '1.7',
                color: theme.textPrimary,
              }}>
                As a fresh graduate, I'm focused on improving through hands-on projects and learning from real-world feedback.
              </p>
            </div>
          </section>

          <section id="contact" className="fade-in">
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: '2rem',
              marginBottom: '2rem',
              fontWeight: '400',
              position: 'relative',
              paddingBottom: '10px',
            }}>
              Contact
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '40px',
                height: '3px',
                backgroundColor: theme.textPrimary,
              }} />
            </h2>

            <p style={{
              fontSize: '1rem',
              lineHeight: '1.7',
              color: theme.textPrimary,
              marginBottom: '1rem',
            }}>
              Feel free to reach out for opportunities or just to connect.
            </p>

            <a
              href="mailto:justineberinacruz001@gmail.com"
              style={{
                color: theme.textPrimary,
                textDecoration: 'none',
                fontSize: '0.9375rem',
              }}
              onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
              onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
            >
              justineberinacruz001@gmail.com
            </a>
          </section>
        </main>
      </div>
    </div>
  );
}