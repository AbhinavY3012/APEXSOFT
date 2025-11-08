import React, { useState, useRef, useEffect } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your virtual assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const websiteKnowledge = {
    // Company Information
    company: {
      name: "APEXSOFT TECHNOLOGY PVT LTD.",
      founded: "2015",
      mission: "To deliver innovative and reliable software solutions that solve complex business challenges and drive growth.",
      vision: "To be a globally recognized leader in technology, known for our commitment to excellence, innovation, and client success.",
      values: ["Innovation", "Integrity", "Collaboration", "Customer Centricity"],
      stats: {
        projects: "150+",
        clients: "50+",
        experience: "5+ years",
        support: "24/7"
      },
      leadership: [
        { name: "Jane Doe", position: "Chief Executive Officer" },
        { name: "John Smith", position: "Chief Technology Officer" },
        { name: "Emily Jones", position: "Chief Operating Officer" }
      ]
    },

    // Services Information
    services: {
      android: {
        name: "Android App Development",
        description: "Crafting innovative and user-friendly Android applications that engage your audience and enhance your brand presence.",
        technologies: ["Kotlin", "Java", "React Native", "Flutter"],
        features: "Custom-built Android apps with intuitive design, feature-rich functionality, and optimized performance."
      },
      ios: {
        name: "iOS App Development", 
        description: "Developing seamless and intuitive iOS applications that deliver exceptional performance and user satisfaction.",
        technologies: ["Swift", "SwiftUI", "UIKit", "React Native"],
        features: "Sleek and powerful apps designed for iPhones and iPads with seamless performance and delightful user experience."
      },
      web: {
        name: "Web Development",
        description: "Building responsive and dynamic websites that are optimized for performance and user experience.",
        subServices: {
          responsive: {
            name: "Responsive Web Design",
            technologies: ["HTML5", "CSS3", "JavaScript", "React"],
            description: "Websites that look and function flawlessly on all devices with focus on user experience and accessibility."
          },
          ecommerce: {
            name: "E-commerce Development", 
            technologies: ["WooCommerce", "Shopify", "Magento", "Custom"],
            description: "Secure and user-friendly e-commerce platforms with all essential features to boost your sales."
          },
          webapp: {
            name: "Web Application Development",
            technologies: ["Node.js", "Python", "PHP", ".NET"],
            description: "Custom web applications tailored to streamline your business processes and specific needs."
          }
        }
      }
    },

    // Portfolio Projects
    portfolio: [
      {
        title: "E-commerce Platform Overhaul",
        description: "Complete redesign and development of a scalable e-commerce platform for a leading retail brand, resulting in a 40% increase in conversions.",
        technologies: ["React", "Node.js", "PostgreSQL", "AWS"]
      },
      {
        title: "Mobile Banking Application", 
        description: "Developed a secure and user-friendly mobile banking application for a financial institution, featuring biometric login and P2P payments.",
        technologies: ["Swift (iOS)", "Kotlin (Android)", "Firebase"]
      },
      {
        title: "Healthcare Management System",
        description: "Built a comprehensive HIPAA-compliant management system for a healthcare provider, streamlining patient records and appointment scheduling.",
        technologies: ["Angular", ".NET Core", "MS SQL Server", "Azure"]
      },
      {
        title: "AI-Powered Analytics Platform",
        description: "Created an AI-driven platform that provides predictive analytics and data visualization for a marketing firm, improving campaign ROI by 25%.",
        technologies: ["Python (Flask)", "Vue.js", "TensorFlow", "Docker"]
      }
    ],

    // Career Information
    careers: {
      openings: [
        { title: "Software Engineer", description: "Develop and maintain high-quality software solutions for our clients." },
        { title: "UI/UX Designer", description: "Create intuitive and visually appealing user interfaces for web and mobile applications." },
        { title: "Project Manager", description: "Lead and manage IT projects, ensuring timely delivery and client satisfaction." }
      ],
      internships: [
        { duration: "1 Month", title: "Short-term Internship", description: "Perfect for students looking to gain quick exposure to the tech industry." },
        { duration: "3 Months", title: "Standard Internship", description: "Comprehensive program covering full-stack development with hands-on project experience." },
        { duration: "6 Months", title: "Extended Internship", description: "In-depth training program with specialization in specific technologies." },
        { duration: "11 Months", title: "Professional Training Program", description: "Comprehensive professional development program with potential for full-time employment." }
      ],
      benefits: ["Competitive Salary", "Professional Development", "Health & Wellness", "Team Building Activities", "Performance Bonuses", "Flexible Work Hours"]
    },

    // Contact Information
    contact: {
      address: "Vishrambag, Sangli - 416415",
      phone: "7796457176, 9172501664",
      email: "apexsofttechnology@gmail.com"
    }
  };

  const predefinedResponses = {
    // Greetings
    'hello': "Hello! Welcome to APEXSOFT TECHNOLOGY PVT LTD. I'm your virtual assistant and I have comprehensive knowledge about our company, services, portfolio, and career opportunities. How can I help you today?",
    'hi': "Hi there! I'm here to help you with detailed information about APEXSOFT TECHNOLOGY. I can tell you about our services, projects, team, careers, and much more!",
    
    // Services
    'services': `We offer comprehensive IT solutions including:

🔹 **Android App Development** - Custom Android apps using Kotlin, Java, React Native, Flutter
🔹 **iOS App Development** - Native iOS apps with Swift, SwiftUI, UIKit
🔹 **Web Development** - Responsive websites, e-commerce platforms, and web applications

We also provide specialized services like AI-powered analytics, healthcare management systems, and enterprise solutions. Which service interests you most?`,

    'android': `**Android App Development** 📱

We create innovative and user-friendly Android applications with:
• Technologies: Kotlin, Java, React Native, Flutter
• Custom-built apps with intuitive design
• Feature-rich functionality and optimized performance
• Focus on user engagement and brand enhancement

Our recent Android project includes a secure mobile banking application with biometric login and P2P payments. Would you like to know more about our Android development process?`,

    'ios': `**iOS App Development** 🍎

We develop seamless iOS applications for iPhones and iPads:
• Technologies: Swift, SwiftUI, UIKit, React Native
• Sleek and powerful app design
• Exceptional performance and user satisfaction
• Optimized for the iOS ecosystem

We've successfully delivered iOS apps for various industries including finance and healthcare. Interested in learning about our iOS development approach?`,

    'web': `**Web Development Services** 🌐

We offer three main web development services:

1. **Responsive Web Design** - HTML5, CSS3, JavaScript, React
   • Flawless functionality across all devices
   • Focus on user experience and accessibility

2. **E-commerce Development** - WooCommerce, Shopify, Magento, Custom
   • Secure and user-friendly platforms
   • All essential features to boost sales

3. **Web Application Development** - Node.js, Python, PHP, .NET
   • Custom applications for business processes
   • Tailored to your specific needs

Which web service interests you most?`,

    // Company Information
    'about': `**About APEXSOFT TECHNOLOGY PVT LTD.** 🏢

Founded in **2015**, we're a leading IT solutions provider with:

**Mission:** To deliver innovative and reliable software solutions that solve complex business challenges and drive growth.

**Vision:** To be a globally recognized leader in technology, known for excellence, innovation, and client success.

**Core Values:** Innovation, Integrity, Collaboration, Customer Centricity

**Our Stats:**
• 150+ Projects Completed
• 50+ Happy Clients  
• 5+ Years Experience
• 24/7 Support Available

**Leadership Team:**
• Jane Doe - CEO
• John Smith - CTO  
• Emily Jones - COO

Would you like to know more about our journey or values?`,

    'portfolio': `**Our Portfolio** 💼

Here are some of our successful projects:

1. **E-commerce Platform Overhaul**
   • 40% increase in conversions for retail brand
   • Tech: React, Node.js, PostgreSQL, AWS

2. **Mobile Banking Application**
   • Secure banking app with biometric login
   • Tech: Swift (iOS), Kotlin (Android), Firebase

3. **Healthcare Management System**
   • HIPAA-compliant patient management
   • Tech: Angular, .NET Core, MS SQL Server, Azure

4. **AI-Powered Analytics Platform**
   • 25% improvement in campaign ROI
   • Tech: Python (Flask), Vue.js, TensorFlow, Docker

Would you like details about any specific project?`,

    'careers': `**Career Opportunities** 💼

**Current Openings:**
• Software Engineer - Develop high-quality software solutions
• UI/UX Designer - Create intuitive user interfaces  
• Project Manager - Lead IT projects and ensure client satisfaction

**Internship Programs:**
• 1 Month - Short-term exposure program
• 3 Months - Full-stack development with hands-on projects
• 6 Months - Technology specialization program
• 11 Months - Professional training with job placement assistance

**Benefits:**
• Competitive Salary • Professional Development
• Health & Wellness • Team Building Activities  
• Performance Bonuses • Flexible Work Hours

Interested in joining our team?`,

    // Contact Information
    'contact': `**Contact Information** 📞

**Address:** Vishrambag, Sangli - 416415

**Phone:** 7796457176, 9172501664

**Email:** apexsofttechnology@gmail.com

**Office Hours:** Monday - Friday, 9:00 AM - 6:00 PM

We also provide 24/7 support for our clients. You can reach out through our contact form on the website or call us directly. How would you prefer to get in touch?`,

    'price': "Our pricing varies based on project complexity, timeline, and specific requirements. We offer competitive rates and flexible payment options. For accurate pricing, I'd recommend scheduling a free consultation where our team can understand your needs and provide a detailed quote. Would you like me to help you get in touch with our sales team?",
    'pricing': "Our pricing varies based on project complexity, timeline, and specific requirements. We offer competitive rates and flexible payment options. For accurate pricing, I'd recommend scheduling a free consultation where our team can understand your needs and provide a detailed quote. Would you like me to help you get in touch with our sales team?",

    // Technologies
    'technology': "We work with cutting-edge technologies including React, Node.js, Swift, Kotlin, Python, Angular, Vue.js, TensorFlow, Docker, AWS, Azure, and many more. Our tech stack is chosen based on project requirements to ensure optimal performance and scalability.",
    'tech': "We work with cutting-edge technologies including React, Node.js, Swift, Kotlin, Python, Angular, Vue.js, TensorFlow, Docker, AWS, Azure, and many more. Our tech stack is chosen based on project requirements to ensure optimal performance and scalability.",

    // Process
    'process': "Our development process includes: 1) Requirement Analysis 2) Design & Planning 3) Development & Testing 4) Deployment 5) Maintenance & Support. We follow agile methodologies and maintain transparent communication throughout the project lifecycle.",

    // Timeline
    'timeline': "Project timelines vary based on complexity. Typically: Simple apps (4-8 weeks), Complex apps (3-6 months), Web applications (6-12 weeks), E-commerce platforms (8-16 weeks). We provide detailed timelines during project planning.",

    'help': `I can help you with comprehensive information about:

🔹 **Services** - Android, iOS, Web Development details
🔹 **Portfolio** - Our successful projects and case studies  
🔹 **Company** - About us, mission, vision, team
🔹 **Careers** - Job openings, internships, benefits
🔹 **Contact** - How to reach us and get quotes
🔹 **Technology** - Tech stacks and development process
🔹 **Pricing** - Cost estimates and consultation

What specific information would you like to know?`,

    'default': "I have extensive knowledge about APEXSOFT TECHNOLOGY including our services, portfolio, team, and processes. Could you please be more specific about what you'd like to know? I can help with information about our Android/iOS/Web development services, company details, career opportunities, or contact information."
  };

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(predefinedResponses)) {
      if (message.includes(key)) {
        return response;
      }
    }
    
    return predefinedResponses.default;
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const quickActions = [
    { text: "Our Services", action: () => setInputMessage("Tell me about your services") },
    { text: "Portfolio", action: () => setInputMessage("Show me your portfolio") },
    { text: "About Company", action: () => setInputMessage("Tell me about APEXSOFT") },
    { text: "Career Opportunities", action: () => setInputMessage("What career opportunities do you have?") },
    { text: "Contact Info", action: () => setInputMessage("How can I contact you?") },
    { text: "Pricing", action: () => setInputMessage("What are your prices?") }
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl transition-all duration-300 ease-out transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary-500/50 flex items-center justify-center ${
          isOpen 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-primary-600 hover:bg-primary-700 animate-pulse hover:animate-none'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        <span className="material-symbols-outlined text-white text-2xl">
          {isOpen ? 'close' : 'support_agent'}
        </span>
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full animate-ping"></div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 max-w-[calc(100vw-3rem)] h-[420px] bg-white dark:bg-secondary-900 rounded-2xl shadow-2xl border border-secondary-200 dark:border-secondary-700 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-3 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">support_agent</span>
              </div>
              <div>
                <h3 className="font-bold text-base">APEXSOFT Assistant</h3>
                <p className="text-primary-100 text-xs">Online • Ready to help</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-primary-600 text-white rounded-br-md'
                      : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-900 dark:text-white rounded-bl-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-primary-100' : 'text-secondary-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-secondary-100 dark:bg-secondary-800 p-3 rounded-2xl rounded-bl-md">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length === 1 && (
            <div className="p-3 border-t border-secondary-200 dark:border-secondary-700">
              <p className="text-xs text-secondary-600 dark:text-secondary-400 mb-2">Quick actions:</p>
              <div className="grid grid-cols-2 gap-1.5">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.action}
                    className="text-xs p-2 bg-secondary-100 dark:bg-secondary-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-secondary-700 dark:text-secondary-300 rounded-lg transition-colors duration-200"
                  >
                    {action.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-secondary-200 dark:border-secondary-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 p-3 border border-secondary-300 dark:border-secondary-600 rounded-xl bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isTyping}
                className="p-3 bg-primary-600 hover:bg-primary-700 disabled:bg-secondary-300 dark:disabled:bg-secondary-700 text-white rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                <span className="material-symbols-outlined text-xl">send</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
