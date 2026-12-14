export const portfolioData = {
  profile: {
    name: 'Talha Mumtaz',
    title: 'Software Engineer',
    role: 'Software Engineer',
    availability: 'Available for projects',
    location: 'Lahore, Pakistan · Remote',
    email: 'mtalha3632@gmail.com',
    phone: '+92 340 4110132',
    cvUrl: '/Talha_Resume.pdf',
    socials: {
      github: 'https://github.com/M-talha-mumtaz',
      linkedin: 'https://linkedin.com/in/m-talha-mumtaz',
      twitter: '#',
      instagram: '#'
    },
    formspreeEndpoint: 'https://formspree.io/f/xzdyykog'
  },
  projects: [
    {
      id: 'studix',
      title: 'Studix — AI Test System',
      description: 'RAG-based assessment app for Lahore Board Intermediate students using a locally hosted Qwen LLM over textbooks and past papers to generate practice tests, evaluate answers, and identify weak topics.',
      tech: ['Python', 'RAG', 'Qwen LLM', 'NLP', 'FastAPI'],
      image: '/projects/studix.webp',
      featured: true,
      github: 'https://github.com/M-talha-mumtaz'
    },
    {
      id: 'stock-chatbot',
      title: 'Zenith Stock AI',
      description: 'Full-stack stock market chatbot that answers market queries and generates predictions using locally deployed Qwen LLM and XGBoost, connected via real-time REST APIs.',
      tech: ['Python', 'FastAPI', 'React', 'Qwen LLM', 'XGBoost', 'Tailwind CSS'],
      image: '/projects/stock.webp',
      featured: true,
      github: 'https://github.com/M-talha-mumtaz/stock-market-assistant'
    },
    {
      id: 'nlp-sentiment',
      title: 'NLP Sentiment Analysis',
      description: 'Text classification benchmark comparing DistilBERT, LSTM, and GRU architectures for multi-class sentiment classification and evaluation.',
      tech: ['Python', 'PyTorch', 'DistilBERT', 'LSTM / GRU', 'NLP'],
      image: '/projects/sentiment.webp',
      featured: true,
      github: 'https://github.com/M-talha-mumtaz'
    },
    {
      id: 'mentairo',
      title: 'MENTAIRO',
      description: 'Mental health platform with secure real-time video consultations.',
      tech: ['Flutter', 'Agora SDK', 'Dart'],
      image: '/projects/mentairo.webp',
      featured: true,
      status: 'Web version coming soon',
      github: 'https://github.com/M-talha-mumtaz/Mentairo'
    },
    {
      id: 'salon',
      title: 'Salon Web App',
      description: 'A modern web application for a salon, featuring service booking, secure admin dashboard, and responsive design.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      image: '/projects/salon.webp',
      featured: true,
      github: 'https://github.com/M-talha-mumtaz/apex-grooming'
    }
  ],
  experiences: [
    {
      id: 'ncai',
      role: 'Generative AI Intern',
      company: 'NCAI, UET',
      period: '2026',
      type: 'Internship',
      location: 'Lahore, Pakistan',
      description: 'Contributed to Studix, a RAG-powered test generation and assessment system for Lahore Board Intermediate students.',
      highlights: [
        'Contributed to Studix, a test generation system for Lahore Board Intermediate students',
        'Applied RAG and NLP to generate practice tests from textbooks and past papers',
        'Analyzed past-paper frequency to identify recurring question patterns'
      ],
      skills: ['Generative AI', 'RAG', 'NLP', 'Qwen LLM', 'Python']
    },
    {
      id: 'netsol',
      role: 'AI/ML Intern',
      company: 'NETSOL Technologies',
      period: 'Aug 2026 – Sept 2026',
      type: 'Internship',
      location: 'Lahore, Pakistan',
      description: 'Built a full-stack stock market chatbot using a locally hosted Qwen language model and integrated ML models for predictions.',
      highlights: [
        'Built a full-stack stock market chatbot that answers user queries and generates predictions using integrated ML models',
        'Ran the Qwen language model locally for NLP, intent detection, and response generation without relying on external LLM APIs',
        'Turned project requirements into a working application with minimal supervision, both independently and within a team'
      ],
      skills: ['AI/ML', 'Qwen LLM', 'NLP', 'React', 'FastAPI', 'Python']
    },
    {
      id: 'ventrex',
      role: 'Full Stack Intern',
      company: 'Ventrex Technologies',
      period: 'May 2026 – July 2026',
      type: 'Internship',
      location: 'Lahore, Pakistan',
      description: 'Directed frontend engineering operations across client-facing web solutions, ensuring pixel-perfect responsive layouts and seamless interactive fidelity.',
      highlights: [
        'Developed and refined user-facing frontend components across production websites',
        'Optimized cross-browser rendering speed and mobile responsiveness',
        'Built reusable, maintainable UI components using modern frontend toolchains'
      ],
      skills: ['Frontend Engineering', 'React', 'JavaScript', 'Tailwind CSS', 'Responsive Web']
    }
  ],
  education: [
    {
      id: 'ue',
      degree: 'BS Computer Science (Post-ADP)',
      institution: 'University of Education, Lahore',
      period: 'Expected May 2027',
      tags: ['AI/ML', 'Software Engineering', 'Algorithms']
    },
    {
      id: 'riphah',
      degree: 'ADP in Computer Science',
      institution: 'Riphah International College',
      period: 'Sept 2025',
      tags: ['CS Foundations', 'Databases', 'Web Systems']
    },
    {
      id: 'pgc',
      degree: 'Intermediate (ICS)',
      institution: 'Punjab Group of Colleges',
      period: 'Oct 2023',
      tags: ['Mathematics', 'Computer Science', 'Physics']
    }
  ],
  certifications: [
    {
      id: 'hccda-ai',
      title: 'HCCDA-AI (Huawei)',
      issuer: 'CORVIT SYSTEMS'
    }
  ],
  roles: [
    {
      id: 'fullstack',
      title: 'FULL STACK ENGINEERING',
      description: 'Architecting robust web applications using React, Node.js, and MongoDB.',
      icon: 'Globe'
    },
    {
      id: 'flutter',
      title: 'MOBILE APP DEVELOPMENT',
      description: 'Building high-performance user interfaces and applications with Dart and Flutter.',
      icon: 'Smartphone'
    },
    {
      id: 'backend',
      title: 'BACKEND DEVELOPMENT',
      description: 'Developing secure and scalable RESTful APIs with Express, Node.js and FastAPI',
      icon: 'Database'
    }
  ],
  skillCategories: [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: 'SiReact', color: '#61DAFB' },
        { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
        { name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06B6D4' },
        { name: 'HTML5', icon: 'SiHtml5', color: '#E34F26' },
        { name: 'CSS3', icon: 'DiCss3', color: '#1572B6' },
        { name: 'Flutter', icon: 'SiFlutter', color: '#02569B' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: 'SiNodedotjs', color: '#339933' },
        { name: 'Express.js', icon: 'SiExpress', color: '#ffffff' },
        { name: 'FastAPI', icon: 'SiFastapi', color: '#009688' },
        { name: 'Python', icon: 'SiPython', color: '#3776AB' }
      ]
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
        { name: 'PostgreSQL', icon: 'DiPostgresql', color: '#4169E1' },
        { name: 'Firebase', icon: 'SiFirebase', color: '#FFCA28' }
      ]
    }
  ]
};
