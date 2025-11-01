import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Linkedin, Users, Lightbulb, Rocket } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const sections = ['hero', 'overview', 'journey', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Key Achievements and Impact Highlights
  const achievements = [
    {
      title: "Client Retention Excellence",
      category: "Customer Success",
      metrics: "95%+ Client Retention",
      description: "Maintained 95%+ client retention across product portfolios at Amcap Home Loans and Still Waters Lending through strategic onboarding frameworks, proactive customer success management, and data-driven health monitoring.",
      highlights: [
        "Drove enterprise-wide onboarding initiatives achieving 90%+ product engagement within first quarter",
        "Developed customer success playbooks and communication templates boosting feature adoption by 25%",
        "Automated KPI dashboards to monitor churn indicators and track customer health scores"
      ]
    },
    {
      title: "Process Optimization & Efficiency",
      category: "Operations Excellence",
      metrics: "30% Reduction in Onboarding Time",
      description: "Designed and implemented scalable onboarding frameworks and SOPs that reduced support ticket volume by 30% and training time by 40% across business units at Still Waters Lending.",
      highlights: [
        "Optimized Salesforce CRM architecture shortening loan funding turnaround by 25%",
        "Eliminated workflow redundancies improving service delivery speed by 30%",
        "Executed full borrower journey mapping to identify and resolve friction points"
      ]
    },
    {
      title: "Cross-Functional Leadership",
      category: "Team & Systems",
      metrics: "200+ Users Supported",
      description: "Directed SaaS workflow operations for 200+ internal and external users while mentoring and training 5+ junior team members, improving issue resolution efficiency by 35%.",
      highlights: [
        "Coordinated cross-functional feedback loops between Sales, Underwriting, and Tech Support",
        "Led comprehensive UAT cycles achieving 100% defect-free production rollouts",
        "Partnered with Engineering to validate compliance, usability, and performance"
      ]
    },
    {
      title: "System Integration & Automation",
      category: "CRM & Technology",
      metrics: "90%+ Adoption Rate",
      description: "Authored detailed SOPs and training guides for digital tool rollouts, achieving 90%+ adoption among loan officers within three months at Supreme Lending.",
      highlights: [
        "Managed release testing, documentation, and validation ensuring 100% compliance",
        "Converted customer feedback and usage analytics into actionable feature enhancements",
        "Increased user satisfaction scores by 20% and aligned product capabilities with business goals"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-display text-black tracking-wide">BIBHUSHA NEUPANE</div>
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'overview', label: 'Overview' },
                { id: 'journey', label: 'Experience' },
                { id: 'projects', label: 'Achievements' },
                { id: 'skills', label: 'Skills' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${
                    activeSection === item.id ? 'text-black font-medium' : 'text-brown hover:text-black'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-12">
              <img 
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                alt="Bibhusha Neupane"
                className="w-40 h-40 rounded-full mx-auto mb-8 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-6xl md:text-7xl font-display text-black mb-8 tracking-wide">
              BIBHUSHA NEUPANE
            </h1>
            <div className="text-xl text-brown mb-4 font-light tracking-widest">
              PRODUCT OPERATIONS MANAGER | SAAS & FINTECH
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-12"></div>
            <p className="text-lg text-brown mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Product Operations Manager with 7+ years of experience improving SaaS and fintech efficiency through data-driven process design and cross-functional execution. 
              Increased client retention to 95%, cut onboarding time by 30%, and boosted adoption by 25% through CRM automation and workflow optimization.
            </p>
            <p className="text-lg text-brown mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Certified Scrum Master with an MBA and a strong record of scaling operational impact across teams. 
              Let's connect to discuss how I can drive operational excellence for your organization.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-brown mb-8 font-light">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>+1 346-387-1559</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <span>bibhushaneupane1@gmail.com</span>
              </div>
              <div className="flex items-center">
                <span>📍 Katy, Texas, USA</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => scrollToSection('projects')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🎯 VIEW KEY ACHIEVEMENTS
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                🤝 START A CONVERSATION
              </button>
            </div>
          </div>
          <div className="text-center mt-20">
            <ChevronDown 
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('overview')}
            />
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <section id="overview" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">OVERVIEW</h2>
          </div>
          <div className="grid lg:grid-cols-1 gap-16 items-center mb-20 w-full max-w-4xl lg:max-w-6xl">
            <div className="space-y-6">            
            <div className="bg-cream p-8 mx-auto rounded-sm">
              <p className="text-lg text-brown leading-relaxed font-light">
                Product Operations Manager with 7+ years of experience improving SaaS and fintech efficiency through data-driven process design and cross-functional execution. 
                Increased client retention to 95%, cut onboarding time by 30%, and boosted adoption by 25% through CRM automation and workflow optimization. 
                Certified Scrum Master with an MBA and a strong record of scaling operational impact across teams.
              </p>
            </div>
          </div> </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-black mx-auto mb-6 flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display text-black mb-4 tracking-wide">OPERATIONS EXCELLENCE</h3>
              <p className="text-brown leading-relaxed font-light">
                I design scalable onboarding frameworks and SOPs that reduce support ticket volume by 30% and training time by 40%. 
                Through process optimization and workflow automation, I eliminate redundancies and improve service delivery speed.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black mx-auto mb-6 flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display text-black mb-4 tracking-wide">CUSTOMER SUCCESS</h3>
              <p className="text-brown leading-relaxed font-light">
                I drive enterprise-wide onboarding and adoption initiatives, achieving 90%+ product engagement within the first quarter of launch. 
                Through comprehensive UAT cycles and structured process documentation, I maintain 95%+ client retention across product portfolios.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black mx-auto mb-6 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display text-black mb-4 tracking-wide">MEASURABLE IMPACT</h3>
              <div className="text-brown space-y-2 font-light">
                <p>Increased client retention to 95% and boosted feature adoption by 25%.</p>
                <p>Reduced onboarding time by 30% and cut support ticket volume by 30%.</p>
                <p>Shortened loan funding turnaround by 25% through CRM optimization.</p>        
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section id="journey" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              7+ Years of Driving Operational Excellence in SaaS & Fintech
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brown/30"></div>
            
            {[
              {
                year: '2015-2017',
                title: 'Master of Health Services Administration',
                description: 'Earned Master of Health Services Administration (MHSA) from Mississippi College, Clinton, MS. This foundation provided me with strong analytical and administrative skills that I would later apply to product operations.',
                color: 'bg-brown/70'
              },
              {
                year: '2018-2020',
                title: 'Master of Business Administration',
                description: 'Completed Master of Business Administration with focus on Project Management & Business Strategy from University of the Cumberlands, Williamsburg, KY. Gained expertise in strategic planning, process optimization, and cross-functional leadership.',
                color: 'bg-brown'
              },
              {
                year: '2018-2020',
                title: 'Supreme Lending - CRM & Process Optimization Lead',
                location: 'Katy, Texas',
                description: 'Executed full borrower journey mapping to identify friction points and optimize CRM and LOS processes, increasing workflow efficiency by 25%. Authored detailed SOPs and training guides for digital tool rollouts, achieving 90%+ adoption. Coordinated cross-functional feedback loops, eliminating workflow redundancies and improving service delivery speed by 30%.',
                color: 'bg-brown'
              },
              {
                year: '2020-2024',
                title: 'Amcap Home Loans - Implementation & Customer Success Manager',
                location: 'Katy, Texas',
                description: 'Directed SaaS workflow operations for 200+ internal and external users, maintaining 95%+ client retention. Developed customer success playbooks that boosted feature adoption by 25%. Led comprehensive UAT cycles enabling 100% defect-free production rollouts. Mentored and trained 5+ junior team members, improving issue resolution efficiency by 35%.',
                color: 'bg-brown'
              },
              {
                year: '2024-Present',
                title: 'Still Waters Lending - Product Operations & Customer Success Manager',
                location: 'Grand Prairie, TX',
                description: 'Directed enterprise-wide onboarding and adoption initiatives, driving 90%+ product engagement within the first quarter of launch. Designed scalable onboarding frameworks reducing support ticket volume by 30% and training time by 40%. Optimized Salesforce CRM architecture, shortening loan funding turnaround by 25%. Developed automated KPI dashboards to monitor churn indicators and track customer health scores.',
                color: 'bg-black'
              }
            ].map((item, index) => (
              <div key={index} className="relative flex items-start mb-16">
                <div className={`w-4 h-4 ${item.color} rounded-full border-4 border-white shadow-lg relative z-10`}></div>
                  <div className="ml-12 bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-brown bg-cream px-4 py-1 tracking-wide">{item.year}</span>
                  </div>
                  <h3 className="text-xl font-display text-black mb-2 tracking-wide">{item.title}</h3>
                  {item.location && (
                    <p className="text-sm text-brown/70 mb-3 font-light">{item.location}</p>
                  )}
                  <p className="text-brown leading-relaxed font-light">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 bg-white p-8 rounded-sm max-w-2xl mx-auto">
            <p className="text-lg text-brown font-light italic">
              Certified Scrum Master with proven expertise in scaling operational impact.<br />
              Driving efficiency, retention, and growth through data-driven process design and cross-functional execution.
            </p>
          </div>
        </div>
      </section>

      {/* Key Achievements Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">KEY ACHIEVEMENTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Measurable impact and results-driven outcomes from my work in Product Operations and Customer Success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="bg-cream p-8 rounded-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {achievement.category}
                  </span>
                </div>
                <h3 className="text-2xl font-display text-black mb-2 tracking-wide leading-tight">
                  {achievement.title}
                </h3>
                <div className="text-lg font-medium text-black mb-4">
                  {achievement.metrics}
                </div>
                <p className="text-brown leading-relaxed font-light mb-4">
                  {achievement.description}
                </p>
                <ul className="space-y-2 mt-4">
                  {achievement.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-2 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in learning more about my approach to operational excellence? 
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out to discuss how I can drive similar results for your organization.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Core competencies that drive product success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { 
                icon: Target, 
                title: 'Product & Program Management', 
                skills: ['Product Operations', 'Product Lifecycle Management', 'Program Management', 'Agile / Scrum Execution', 'Process Optimization', 'Workflow Automation', 'Change Management'] 
              },
              { 
                icon: Users, 
                title: 'Customer Success & Implementation', 
                skills: ['Customer Success Management', 'Onboarding & Enablement', 'Account Retention & Growth', 'Voice of Customer (VoC)', 'NPS / CSAT Analysis', 'Implementation Management', 'Renewal Strategy'] 
              },
              { 
                icon: Rocket, 
                title: 'CRM & Systems Optimization', 
                skills: ['Salesforce CRM', 'HubSpot', 'Encompass LOS', 'JIRA', 'Confluence', 'Asana', 'Notion', 'Power BI', 'Excel (Advanced)', 'System Integrations'] 
              },
              { 
                icon: TrendingUp, 
                title: 'Analytics & Leadership', 
                skills: ['KPI Development', 'Performance Dashboards', 'Data-Driven Decision Making', 'Forecasting & Reporting', 'Cross-Functional Coordination', 'Stakeholder Management', 'Team Leadership', 'Certified Scrum Master (CSM)'] 
              }
            ].map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's connect to discuss how I can drive operational excellence, improve customer success, and scale operational impact for your organization.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a 
                href="tel:+13463871559"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 346-387-1559
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a 
                href="mailto:bibhushaneupane1@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                bibhushaneupane1@gmail.com
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a 
                href="https://www.linkedin.com/in/bibhusha-neupane-91957a167/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <span className="text-white/80 font-light">📍 Katy, Texas, USA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2025 Bibhusha Neupane. Product Operations Manager | SaaS & Fintech.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;