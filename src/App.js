import React, { useState, useEffect } from 'react';
import './App.css';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showGoToTop, setShowGoToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 50);
      setShowGoToTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution built with React and Laravel",
      gradient: "from-blue-500 to-purple-600",
      tags: ["React", "Laravel"]
    },
    {
      title: "Task Management App",
      description: "Real-time collaboration tool with Node.js and MongoDB",
      gradient: "from-green-500 to-teal-600",
      tags: ["Node.js", "MongoDB"]
    },
    {
      title: "Analytics Dashboard",
      description: "Data visualization dashboard with React and D3.js",
      gradient: "from-purple-500 to-pink-600",
      tags: ["React", "D3.js"]
    },
    {
      title: "Social Media Platform",
      description: "Full-featured social platform with real-time messaging",
      gradient: "from-yellow-500 to-orange-600",
      tags: ["PHP", "MySQL"]
    },
    {
      title: "Mobile Banking App",
      description: "Secure banking solution with advanced authentication",
      gradient: "from-red-500 to-pink-600",
      tags: ["Laravel", "Vue.js"]
    },
    {
      title: "Learning Management System",
      description: "Educational platform with video streaming and assessments",
      gradient: "from-indigo-500 to-blue-600",
      tags: ["React", "Express"]
    }
  ];

  const experiences = [
    {
      title: "Senior Software Engineer",
      company: "Tech Hertz",
      period: "August 2023 - Present | Karachi, Pakistan",
      description: "Architected scalable microservices using Express.js and TypeScript, improving system performance by 40% and supporting 1M+ daily active users. Led full-stack development with Next.js and optimized PostgreSQL performance.",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "Software Engineer",
      company: "IT Cords Solutions",
      period: "July 2020 - July 2023 | Karachi, Pakistan",
      description: "Developed robust backend solutions using PHP, Node.js, and Express.js. Collaborated on frontend development with Vue.js and Nuxt.js, leading to 20% increase in user engagement for 500K+ monthly active users.",
      gradient: "from-green-500 to-teal-600"
    },
    {
      title: "Backend Developer",
      company: "Web Fuses",
      period: "June 2018 - September 2020 | Karachi, Pakistan",
      description: "Managed comprehensive backend development using Node.js, PHP, and database technologies. Collaborated with cross-functional teams and orchestrated RESTful API integrations for e-commerce platforms.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Web Developer",
      company: "Hashes n Tags",
      period: "February 2016 - May 2018 | Karachi, Pakistan",
      description: "Developed custom APIs using PHP and created responsive user interfaces using HTML5, CSS3, JavaScript, and Vue.js. Designed efficient database solutions with MySQL for secure data management.",
      gradient: "from-red-500 to-orange-600"
    }
  ];

  const educationData = [
    {
      degree: "Bachelor of Computer Science",
      institution: "Newports Institute of Communications and Economics",
      period: "2019 - 2023",
      description: "Specialized in Software Engineering and modern programming languages. Focus on web development and database systems.",
      icon: "BS",
      color: "blue"
    },
    {
      degree: "ACCP-Pro Diploma",
      institution: "Aptech Computer Education, Karachi",
      period: "2016 - 2020",
      description: "Comprehensive programming diploma covering multiple technologies including web development, databases, and software engineering principles.",
      icon: "ACCP",
      color: "green"
    },
    {
      degree: "Higher Secondary Certificate",
      institution: "Jinnah Govt College Nazimabad, Karachi",
      period: "2011 - 2013",
      description: "Pre-Engineering with focus on Mathematics, Physics, and Chemistry. Built strong analytical and problem-solving foundation.",
      icon: "HSC",
      color: "purple"
    },
    {
      degree: "Secondary School Certificate",
      institution: "New Progressive Public School, Karachi",
      period: "2009 - 2011",
      description: "Computer Science specialization with early exposure to programming concepts and logical thinking development.",
      icon: "SSC",
      color: "orange"
    }
  ];

  const certifications = [
    {
      title: "PHP and CodeIgniter Framework",
      institution: "Hazza Institute of Technology",
      issued: "September 2023",
      credentialId: "23001020625",
      description: "Professional certification in PHP programming and CodeIgniter MVC framework development with hands-on project experience.",
      icon: "PHP",
      color: "blue"
    },
    {
      title: "Node.js Developer Certification",
      institution: "Tech Academy",
      issued: "In Progress",
      description: "Advanced Node.js development with Express.js, database integration, and API development best practices.",
      icon: "Node",
      color: "green"
    },
    {
      title: "React.js Professional Developer",
      institution: "Frontend Masters",
      issued: "In Progress",
      description: "Advanced React.js concepts including hooks, context, state management, and modern development patterns.",
      icon: "React",
      color: "purple"
    },
    {
      title: "AWS Cloud Practitioner",
      institution: "Amazon Web Services",
      issued: "Pursuing",
      description: "Foundational understanding of AWS cloud services, architecture, and deployment strategies for scalable applications.",
      icon: "AWS",
      color: "red"
    }
  ];

  const skills1 = ["REACT", "NODE.JS", "LARAVEL", "JAVASCRIPT", "PHP", "MONGODB", "MYSQL"];
  const skills2 = ["HTML5", "CSS3", "TAILWIND", "BOOTSTRAP", "GIT", "DOCKER", "AWS"];

  return (
    <div className="bg-gray-50">
      {/* Fixed Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Hamburger Menu */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`text-2xl hover:text-blue-600 transition-colors z-50 relative ${
              isScrolled || isMenuOpen ? 'text-gray-800' : 'text-white'
            }`}
          >
            <span className={isMenuOpen ? 'hidden' : 'block'}>☰</span>
            <span className={isMenuOpen ? 'block text-3xl' : 'hidden'}>✕</span>
          </button>
          
          {/* Center Name */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <span className={`font-bold text-xl transition-colors ${
              isScrolled || isMenuOpen ? 'text-gray-800' : 'text-white'
            }`}>
              Anas Bin Ikhlas
            </span>
          </div>
          
          {/* Let's Connect Button */}
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm hover:bg-blue-700 transition-colors"
          >
            Let's Connect
          </button>
        </div>
      </nav>

      {/* Slide-Out Menu */}
      <div className={`fixed inset-0 bg-white flex flex-col items-center justify-center space-y-8 text-2xl z-40 transition-all duration-300 ${
        isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full pointer-events-none'
      }`}>
        <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition-colors">About</button>
        <button onClick={() => scrollToSection('skills')} className="hover:text-blue-600 transition-colors">Skills</button>
        <button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 transition-colors">Projects</button>
        <button onClick={() => scrollToSection('experience')} className="hover:text-blue-600 transition-colors">Experience</button>
        <button onClick={() => scrollToSection('education')} className="hover:text-blue-600 transition-colors">Education</button>
        <button onClick={() => scrollToSection('certifications')} className="hover:text-blue-600 transition-colors">Certifications</button>
        <button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 transition-colors">Contact</button>
      </div>

      {/* Go to Top Button */}
      <div 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 ${
          showGoToTop ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        ↑
      </div>

      {/* 1. Landing Section */}
      <section id="home" className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-gray-900 flex items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-[150px] md:text-[200px] lg:text-[190px] font-black text-white mb-8 animate-pulse leading-none text-center">
  ANAS BIN<br />IKHLAS
</h1>

          <p className="text-2xl md:text-3xl mb-8 text-gray-200">
            Full Stack Developer
          </p>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-300">
            Crafting digital experiences with modern technologies
          </p>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="text-center">
            <div className="w-80 h-80 mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/anas2.JPEG" 
                alt="Anas Bin Ikhlas" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
            
            {/* Right - About Text */}
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">About Me</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  I'm a passionate Full Stack Developer with over 5 years of experience 
                  creating digital solutions that make a difference. My journey in tech 
                  started with curiosity and has evolved into a deep expertise in modern 
                  web technologies.
                </p>
                <p>
                  I specialize in React, Node.js, Laravel, and cloud technologies. 
                  My approach combines technical excellence with creative problem-solving 
                  to deliver exceptional user experiences.
                </p>
                <p>
                  When I'm not coding, I'm exploring new technologies, contributing to 
                  open-source projects, or mentoring aspiring developers in the community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Skills Section */}
      <section id="skills" className="py-20 bg-gray-900 text-white overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <h2 className="text-6xl font-bold text-center mb-8">Skills</h2>
        </div>
        
        {/* First scrolling line */}
        <div className="mb-8">
          <div className="flex space-x-8 animate-scroll whitespace-nowrap">
            {skills1.map((skill, index) => (
              <span key={index} className={`text-6xl font-bold whitespace-nowrap ${
                index % 7 === 0 ? 'text-blue-400' :
                index % 7 === 1 ? 'text-green-400' :
                index % 7 === 2 ? 'text-red-400' :
                index % 7 === 3 ? 'text-yellow-400' :
                index % 7 === 4 ? 'text-purple-400' :
                index % 7 === 5 ? 'text-pink-400' : 'text-cyan-400'
              }`}>
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        {/* Second scrolling line (reverse direction) */}
        <div>
          <div className="flex space-x-8 animate-scroll-reverse whitespace-nowrap">
            {skills2.map((skill, index) => (
              <span key={index} className={`text-6xl font-bold whitespace-nowrap ${
                index % 7 === 0 ? 'text-indigo-400' :
                index % 7 === 1 ? 'text-orange-400' :
                index % 7 === 2 ? 'text-teal-400' :
                index % 7 === 3 ? 'text-rose-400' :
                index % 7 === 4 ? 'text-emerald-400' :
                index % 7 === 5 ? 'text-violet-400' : 'text-amber-400'
              }`}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-bold text-center text-gray-900 mb-16">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className={`h-48 bg-gradient-to-br ${project.gradient}`}></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex space-x-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className={`px-3 py-1 text-sm rounded-full ${
                        tag === 'React' ? 'bg-blue-100 text-blue-600' :
                        tag === 'Laravel' ? 'bg-red-100 text-red-600' :
                        tag === 'Node.js' ? 'bg-green-100 text-green-600' :
                        tag === 'MongoDB' ? 'bg-gray-100 text-gray-600' :
                        tag === 'D3.js' ? 'bg-purple-100 text-purple-600' :
                        tag === 'PHP' ? 'bg-yellow-100 text-yellow-600' :
                        tag === 'MySQL' ? 'bg-blue-100 text-blue-600' :
                        tag === 'Vue.js' ? 'bg-green-100 text-green-600' :
                        'bg-indigo-100 text-indigo-600'
                      }`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Experience Section */}
      <section id="experience" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-bold text-center text-gray-900 mb-16">Work Experience</h2>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}>
                <div className={`md:w-1/2 mb-8 md:mb-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                    <p className={`font-semibold mb-2 ${
                      index % 4 === 0 ? 'text-blue-600' :
                      index % 4 === 1 ? 'text-green-600' :
                      index % 4 === 2 ? 'text-purple-600' : 'text-red-600'
                    }`}>
                      {exp.company}
                    </p>
                    <p className="text-gray-500 mb-4">{exp.period}</p>
                    <p className="text-gray-600">{exp.description}</p>
                  </div>
                </div>
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                  <div className={`w-80 h-60 bg-gradient-to-br ${exp.gradient} rounded-2xl mx-auto`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Education Section */}
      <section id="education" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-bold text-center text-gray-900 mb-16">Education</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {educationData.map((edu, index) => (
              <div key={index} className={`bg-gradient-to-br p-8 rounded-2xl shadow-lg ${
                edu.color === 'blue' ? 'from-blue-50 to-indigo-50' :
                edu.color === 'green' ? 'from-green-50 to-emerald-50' :
                edu.color === 'purple' ? 'from-purple-50 to-violet-50' :
                'from-orange-50 to-red-50'
              }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                  edu.color === 'blue' ? 'bg-blue-600' :
                  edu.color === 'green' ? 'bg-green-600' :
                  edu.color === 'purple' ? 'bg-purple-600' :
                  'bg-orange-600'
                }`}>
                  <span className="text-white text-sm font-bold">{edu.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                <p className={`font-semibold mb-2 ${
                  edu.color === 'blue' ? 'text-blue-600' :
                  edu.color === 'green' ? 'text-green-600' :
                  edu.color === 'purple' ? 'text-purple-600' :
                  'text-orange-600'
                }`}>
                  {edu.institution}
                </p>
                <p className="text-gray-500 mb-4">{edu.period}</p>
                <p className="text-gray-600">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Certifications Section */}
      <section id="certifications" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-bold text-center text-gray-900 mb-16">Certifications</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className={`bg-white p-8 rounded-2xl shadow-lg border-l-4 ${
                cert.color === 'blue' ? 'border-blue-500' :
                cert.color === 'green' ? 'border-green-500' :
                cert.color === 'purple' ? 'border-purple-500' :
                'border-red-500'
              }`}>
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mr-4 ${
                    cert.color === 'blue' ? 'bg-blue-100' :
                    cert.color === 'green' ? 'bg-green-100' :
                    cert.color === 'purple' ? 'bg-purple-100' :
                    'bg-red-100'
                  }`}>
                    <span className={`font-bold ${
                      cert.color === 'blue' ? 'text-blue-600' :
                      cert.color === 'green' ? 'text-green-600' :
                      cert.color === 'purple' ? 'text-purple-600' :
                      'text-red-600'
                    } ${cert.icon.length > 4 ? 'text-sm' : 'text-xl'}`}>
                      {cert.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{cert.title}</h3>
                    <p className={`font-semibold ${
                      cert.color === 'blue' ? 'text-blue-600' :
                      cert.color === 'green' ? 'text-green-600' :
                      cert.color === 'purple' ? 'text-purple-600' :
                      'text-red-600'
                    }`}>
                      {cert.institution}
                    </p>
                  </div>
                </div>
                <p className="text-gray-500 mb-2">Issued: {cert.issued}</p>
                {cert.credentialId && (
                  <p className="text-gray-500 mb-2">Credential ID: {cert.credentialId}</p>
                )}
                <p className="text-gray-600">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-5xl font-bold mb-6">LET'S CONNECT</h2>
            <p className="text-xl text-gray-300">Have a project in mind? Let's discuss how we can bring your ideas to life.</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const mailtoLink = `mailto:anasbinikhlas195@gmail.com?subject=Portfolio Contact from ${formData.get('name')}&body=Name: ${formData.get('name')}%0D%0AEmail: ${formData.get('email')}%0D%0A%0D%0A${formData.get('message')}`;
              window.location.href = mailtoLink;
            }}>
              {/* Your Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  placeholder="Enter your full name"
                />
              </div>
              
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  placeholder="your.email@example.com"
                />
              </div>
              
              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="6" 
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm resize-none"
                  placeholder="Tell me about your project or just say hello..."
                ></textarea>
              </div>
              
              {/* Submit Button */}
              <div className="text-center">
                <button 
                  type="submit" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-2xl"
                >
                  Send Message
                </button>
              </div>
            </form>
            
            {/* Contact Info */}
            <div className="mt-16 text-center">
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-xl">📧</span>
                  </div>
                  <p className="text-gray-300">anasbinikhlas195@gmail.com</p>
                </div>
                <div>
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-xl">📍</span>
                  </div>
                  <p className="text-gray-300">Karachi, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2024 Anas Bin Ikhlas. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="https://www.linkedin.com/in/anas-bin-ikhlas-8b9279146" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="https://github.com/anasbinikhlas" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
            <a href="https://x.com/Anasbinikhlas" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">X</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;