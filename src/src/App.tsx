import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Linkedin, Github, Instagram } from 'lucide-react';
import { MatrixBackground } from '../components/MatrixBackground';
import FloatingCards from '../components/FloatingCards';
import { PortfolioModal } from '../components/PortfolioModal';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { ScrollArea } from '../components/ui/scroll-area';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
const FONT_FAMILY = "'Apple Garamond ITC', Georgia, serif";

const portfolioData = {
  projects: [
    {
      id: 1,
      title: "Adaptxt",
      description: "This project is a versatile Optical Character Recognition (OCR) and translation tool designed to process both images and PDF documents and leveraging NLP to translate the text into different languages and give users an option to summarize the contents of a document in their preferred language.",
      date: "September 2024",
      tags: ["Python", "Tesseract", "Machine Learning", "NLP", "TTS", "Streamlit"],
      link: "https://adaptxt.streamlit.app/",
      status: "Completed" as const,
      glyph: "📄"
    },
    {
      id: 2,
      title: "LSTM Based Stock Prediction",
      description: "Stock Trend Prediction with LSTM is a powerful tool designed to empower users with insights into the dynamic world of stock market trends. Leveraging cutting-edge technologies such as Long Short-Term Memory (LSTM) networks and real-time data from Yahoo Finance, this project enables users to forecast future price movements of stocks with precision. It also uses SQL and news.api so that users can log in and build their own portfolio and keep track of particular stock tickers, uses SQL3 to keep track of user database.",
      date: "December 2024",
      tags: ["Python", "LSTM", "Neural Networks", "SQL", "API", "Visualizations", "Streamlit"],
      link: "https://github.com/RahulJ15/Stock-Prediction",
      status: "Completed" as const,
      glyph: "📈"
    },
    {
      id: 3,
      title: "Fruit Ninja Dupe",
      description: "Slice your way through a fruit-filled adventure! This Python implementation of the classic Fruit Ninja game leverages the power of Pygame to bring a delightful slicing experience. Choose your theme, sharpen your skills and learn fun fruit facts along the way!! As the score increases the difficulty increases dynamically.",
      date: "October 2023",
      tags: ["Python", "ML", "API", "Graphics", "Pygame"],
      link: "https://github.com/RahulJ15/fruitninja-dupe",
      status: "Completed" as const,
      glyph: "🍎"
    },
    {
      id: 4,
      title: "American Sign Language",
      description: "This project focuses on building a Convolutional Neural Network (CNN) model to recognize American Sign Language (ASL) hand signs. The model is trained using the Sign Language MNIST dataset and is deployed for real-time sign language prediction using a webcam feed.",
      date: "August 2024",
      tags: ["Machine Learning", "AI", "CNN", "OpenCV", "TensorFlow", "Keras", "MediaPipe"],
      link: "https://github.com/RahulJ15/American-Sign-Language-",
      status: "Completed" as const,
      glyph: "🤟"
    }
  ],
  publicationsAndCertificates: [
    {
      id: 1,
      title: "IEEE ICCCSMD: Automating Video Frame Analysis for Emotion Recognition and Captioning in Real Time",
      description: "Facial Emotion Recognition (FER) — Developed an automated real-time FER system using deep learning to detect emotions from video frames, generate captions, and identify key emotional moments. Leveraged the Indian Spontaneous Expression Database (ISED) and optimized model accuracy using CNN-RNN hybrids, attention mechanisms, and Bayesian Optimization, improving validation accuracy from ~63% to ~82%.",
      date: "December 2024",
      tags: ["Deep Learning", "Emotion Recognition", "CNN-RNN", "Computer Vision", "Real-time Processing"],
      paperLink: "https://ieeexplore.ieee.org/document/11015145",
      certificateLink: "https://drive.google.com/drive/folders/1ipjmVZWEFkpC62afDSkTMXdz8dnh403I?usp=sharing",
      status: "Published" as const,
      glyph: "🎭"
    },
    {
      id: 2,
      title: "ICETIGT Conference: Building Smart Cities: Utilising Data Science and Artificial Intelligence for Better Energy Consumption and Management",
      description: "Data Science for Renewable Energy — Explored how data science, machine learning, and predictive analytics optimize energy generation, storage, and distribution in renewable systems. Analyzed energy consumption patterns to enhance efficiency and sustainability, highlighting data-driven innovations that accelerate the transition to cleaner and smarter energy infrastructures.",
      date: "September 2024",
      tags: ["Data Science", "Smart Cities", "Renewable Energy", "Machine Learning", "Sustainability"],
      paperLink: "https://drive.google.com/file/d/1BpICuo6XaxBPIIiFhPtu1T1uTYdWIcN_/view?usp=drive_link",
      certificateLink: "https://drive.google.com/file/d/1blOQItt_uVFtkLBQUBlndzbHMsNZJGou/view?usp=drive_link",
      status: "Presented; In Progress" as const,
      glyph: "🏙️"
    },
    {
      id: 3,
      title: "Research Embedded Learning Poster Symposium",
      description: "Adaptxt, a multilingual OCR application combining text recognition, translation, and summarization across eight languages, achieved 75-90% accuracy depending on script complexity. The project was presented at the NMIMS MPSTME Research Embedded Learning Poster Symposium, showcasing its real-world applications in document accessibility and cross-language communication.",
      date: "March 2024",
      tags: ["OCR", "Multilingual Processing", "Machine Learning", "NLP", "Document Processing"],
      link: "https://drive.google.com/drive/folders/1pYCfEqe0ymbhQF_4cq7CxoifVGnILhYb?usp=drive_link",
      status: "Published" as const,
      glyph: "📄"
    }
  ],
  magazine: [
    {
      id: 1,
      title: "JOA Vol 1: Pilot",
      description: "The inaugural issue of Jack of All magazine - a creative exploration that set the tone for monthly deep dives into culture, technology, and human experience.",
      date: "Jun 2024",
      tags: ["Launch Issue", "Creative Writing", "Culture", "Monthly"],
      link: "https://pubhtml5.com/lxldt/qsdl/",
      glyph: "🚀"
    },
    {
      id: 2,
      title: "JOA Vol 2: Nostalgia",
      description: "A journey through memory and time, exploring how nostalgia shapes our present and influences our future decisions in an ever-evolving world.",
      date: "Jul 2024",
      tags: ["Memory", "Reflection", "Culture", "Psychology"],
      link: "https://pubhtml5.com/lxldt/othk/",
      glyph: "📸"
    },
    {
      id: 3,
      title: "JOA Vol 3: Design",
      description: "An exploration of design thinking, visual aesthetics, and the intersection of form and function in creating meaningful human experiences.",
      date: "Aug 2024",
      tags: ["Design Thinking", "Aesthetics", "UX", "Visual Arts"],
      link: "https://pubhtml5.com/lxldt/tccu/",
      glyph: "🎨"
    },
    {
      id: 4,
      title: "JOA Vol 4: Mumbai",
      description: "A love letter to the city of dreams - exploring Mumbai's unique culture, hustle, diversity, and the stories that make it India's beating heart.",
      date: "Sep 2024",
      tags: ["Mumbai", "Urban Culture", "City Life", "India"],
      link: "https://pubhtml5.com/lxldt/rtpa/",
      glyph: "🏙️"
    },
    {
      id: 5,
      title: "JOA Vol 5: Places",
      description: "Stories of spaces that shape us - from childhood homes to distant lands, examining how geography influences identity and belonging.",
      date: "Oct 2024",
      tags: ["Geography", "Travel", "Identity", "Belonging"],
      link: "https://pubhtml5.com/lxldt/jdoq/",
      glyph: "🗺️"
    },
    {
      id: 6,
      title: "JOA Vol 6: Faith",
      description: "An exploration of belief systems, spirituality, and the role of faith in navigating uncertainty and finding meaning in modern life.",
      date: "Nov 2024",
      tags: ["Spirituality", "Belief", "Philosophy", "Meaning"],
      link: "https://pubhtml5.com/lxldt/gcwr/",
      glyph: "✨"
    },
    {
      id: 7,
      title: "JOA Vol 7: Mundane",
      description: "Finding extraordinary beauty in ordinary moments - celebrating the profound significance hidden within our daily routines and simple experiences.",
      date: "Dec 2024",
      tags: ["Daily Life", "Mindfulness", "Beauty", "Routine"],
      link: "https://pubhtml5.com/lxldt/tidw/",
      glyph: "☕"
    },
    {
      id: 8,
      title: "JOA Vol 8: Love",
      description: "Understanding love in all its forms - romantic, familial, platonic, and self-love - and how these connections define our human experience.",
      date: "Jan 2025",
      tags: ["Relationships", "Human Connection", "Emotion", "Psychology"],
      link: "https://pubhtml5.com/lxldt/jnah/",
      glyph: "💝"
    },
    {
      id: 9,
      title: "JOA Vol 9: Cinema",
      description: "The magic of storytelling through film - exploring how cinema reflects society, shapes culture, and creates shared emotional experiences.",
      date: "Feb 2025",
      tags: ["Film", "Storytelling", "Culture", "Visual Arts"],
      link: "https://pubhtml5.com/lxldt/arwc/",
      glyph: "🎬"
    },
    {
      id: 10,
      title: "JOA Vol 10: Facade",
      description: "Examining the masks we wear and the authenticity we seek - a deep dive into identity, social media, and the tension between public and private selves.",
      date: "Mar 2025",
      tags: ["Identity", "Authenticity", "Social Media", "Psychology"],
      link: "https://pubhtml5.com/lxldt/vtdb/",
      glyph: "🎭"
    },
    {
      id: 11,
      title: "JOA Vol 11: Drafts",
      description: "The beauty of unfinished work - exploring creativity in process, the value of iteration, and finding meaning in our incomplete endeavors.",
      date: "Apr 2025",
      tags: ["Creativity", "Process", "Writing", "Iteration"],
      link: "https://pubhtml5.com/lxldt/hjdp/",
      glyph: "📝"
    },
    {
      id: 12,
      title: "JOA Vol 12: AI",
      description: "Artificial Intelligence and human creativity - examining how AI tools are reshaping creative processes while exploring the enduring value of human imagination.",
      date: "May 2025",
      tags: ["Artificial Intelligence", "Creativity", "Technology", "Future"],
      link: "https://pubhtml5.com/lxldt/nfkv/",
      glyph: "🤖"
    }
  ]
};

export default function App() {
  const [selectedModal, setSelectedModal] = useState<'projects' | 'publicationsAndCertificates' | 'magazine' | null>(null);
  const [selectedTab, setSelectedTab] = useState<'about' | 'contact' | 'resume' | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedModal) setSelectedModal(null);
        else if (selectedTab) setSelectedTab(null);
      }
    };

    if (selectedModal || selectedTab) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [selectedModal, selectedTab]);


  const galleryItems = [
    {
      image: "https://images.unsplash.com/photo-1532153955177-f59af40d6472?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Publications and Certificates",
      onClick: () => setSelectedModal('publicationsAndCertificates')
    },
    {
      image: "https://images.unsplash.com/photo-1721244654346-9be0c0129e36?q=80&w=1978&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Projects",
      onClick: () => setSelectedModal('projects')
    },
    {
      image: "https://images.unsplash.com/photo-1759649375571-c62ad54c1895?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Magazine",
      onClick: () => setSelectedModal('magazine')
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      <MatrixBackground />
      
      <div className="relative z-10 flex flex-col min-h-screen">
  
        <motion.div 
          className="text-center py-6 sm:py-8 md:py-12 px-4 sm:px-6 md:px-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <motion.h1 
              className="mb-4 sm:mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent leading-tight custom-title-size"
              style={{ 
                fontFamily: FONT_FAMILY,
              }}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Hi, I am{' '}
              <motion.button
                onClick={() => setSelectedTab('about')}
                className="relative inline-block underline decoration-2 underline-offset-4 hover:decoration-4 transition-all duration-300 cursor-pointer bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  filter: 'drop-shadow(0 0 0px rgba(59, 130, 246, 0))',
                  transition: 'filter 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.6)) drop-shadow(0 0 40px rgba(59, 130, 246, 0.4))';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = 'drop-shadow(0 0 0px rgba(59, 130, 246, 0))';
                }}
              >
                Rahul Jiandani
              </motion.button>
              !
            </motion.h1>
            

            <motion.div
              className="absolute -bottom-2 sm:-bottom-4"
              style={{
                right: 'clamp(120px, 20vw, 180px)', // Shifted more to the left
                transform: 'translateX(-20px)' // Fine-tune to be near the second "i"
              }}
              initial={{ opacity: 0, x: 20, rotate: -10 }}
              animate={{ opacity: 1, x: 0, rotate: -5 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <motion.p
                className="text-primary/70 pointer-events-none select-none"
                style={{
                  fontFamily: "'Kalam', 'Indie Flower', cursive",
                  fontSize: 'clamp(14px, 2.5vw, 20px)',
                  transform: 'rotate(-8deg)',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                }}
                animate={{
                  rotate: [-8, -6, -10, -8],
                  y: [0, -2, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                ↖ click me:
              </motion.p>
              

              <motion.div
                className="w-12 sm:w-16 h-0.5 bg-primary/40 ml-2"
                style={{ transform: 'rotate(-8deg) translateY(-8px)' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              />
            </motion.div>
          </div>


          <motion.div 
            className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {[
              { display: 'Contact', key: 'contact' },
              { display: 'Work Experience & Education', key: 'resume' }
            ].map((tab) => (
              <motion.button
                key={tab.key}
                onClick={() => setSelectedTab(tab.key as 'contact' | 'resume')}
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-muted-foreground hover:text-foreground transition-colors duration-300 relative group px-2 py-1"
                style={{ fontFamily: FONT_FAMILY }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab.display}
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            ))}
          </motion.div>

          <motion.p 
            className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg lg:text-xl px-2"
            style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Explore my journey in technology through three key areas. <span className="hidden sm:inline">Hover for glow effects and</span> Click on any card to discover more about my work and achievements.
          </motion.p>
        </motion.div>


        <motion.div 
          className="flex-1 relative -mt-4 sm:-mt-6 md:-mt-8 min-h-[60vh] sm:min-h-[65vh] md:min-h-[70vh]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <FloatingCards
            items={galleryItems}
            textColor="#000000"
            font={window.innerWidth < 768 ? `bold 24px ${FONT_FAMILY}` : `bold 32px ${FONT_FAMILY}`}
            disabled={selectedModal !== null || selectedTab !== null}
          />
        </motion.div>


        <motion.div 
          className="text-center py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm md:text-base text-muted-foreground" style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                <span className="text-xs sm:text-sm">✨</span>
              </div>
              <span className="hidden sm:inline">Hover for glow effects</span>
              <span className="sm:hidden">Floating portfolio cards</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                <span className="text-xs sm:text-sm">👆</span>
              </div>
              <span>Click to explore details</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                <span className="text-xs sm:text-sm">🎯</span>
              </div>
              <span className="hidden sm:inline">Three key areas of expertise</span>
              <span className="sm:hidden">Three focus areas</span>
            </div>
          </div>
        </motion.div>
      </div>


      <PortfolioModal
        isOpen={selectedModal === 'publicationsAndCertificates'}
        onClose={() => setSelectedModal(null)}
        title="Publications and Certificates"
        items={portfolioData.publicationsAndCertificates}
        color="#10b981"
      />
      
      <PortfolioModal
        isOpen={selectedModal === 'projects'}
        onClose={() => setSelectedModal(null)}
        title="Projects"
        items={portfolioData.projects}
        color="#3b82f6"
      />
      
      <PortfolioModal
        isOpen={selectedModal === 'magazine'}
        onClose={() => setSelectedModal(null)}
        title="Magazine"
        items={portfolioData.magazine}
        color="#f59e0b"
      />

      <Dialog open={selectedTab === 'about'} onOpenChange={(open) => !open && setSelectedTab(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] w-[95vw] sm:w-full mx-auto">
          <DialogHeader>
            <DialogTitle style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }} className="text-3xl">
              About Rahul Jiandani
            </DialogTitle>
            <DialogDescription style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }} className="text-lg">
              Learn more about my background, experience, and passion for technology
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="space-y-6" style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}>
              <div className="text-lg leading-relaxed text-muted-foreground">
                <p className="mb-4">
                  I'm Rahul Jiandani, a data scientist and problem solver who believes that technology, when crafted with care, can help people do wonderful things. My work lies at the intersection of machine learning, behavioral data, and design thinking. I enjoy building systems that don't just make predictions but make sense—tools that connect human emotion, data, and decision-making in meaningful ways.
                </p>
                <p className="mb-4">
                  I have a deep interest in using data science and machine learning to design products that make life simpler, smarter, and more human. Curiosity drives everything I do, from exploring new algorithms to finding creative ways to translate data into impact.
                </p>
                <p className="mb-4">
                  Outside of academics and research, I write and design Jack of All, a monthly magazine that explores how creativity and technology shape the world around us. Whether I'm writing, cooking, or coding, I approach each with the same mindset: precision, patience, and care.
                </p>
                <p className="mb-4">
                  I'm always excited to collaborate on innovative projects and connect with fellow technology enthusiasts. Feel free to reach out—I'd love to exchange ideas, explore potential collaborations, or simply talk about building meaningful technology.
                </p>
              </div>
              
              <div className="border-t pt-6">
                <h3 className="text-xl mb-3">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'Machine Learning', 'Data Science', 'NLP', 'LSTM', 'Neural Networks', 'TensorFlow', 'OpenCV', 'SQL', 'Streamlit', 'AI/ML', 'Computer Vision', 'React', 'TypeScript', 'HTML'].map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedTab === 'contact'} onOpenChange={(open) => !open && setSelectedTab(null)}>
        <DialogContent className="max-w-2xl w-[95vw] sm:w-full mx-auto">
          <DialogHeader>
            <DialogTitle style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }} className="text-3xl">
              Get In Touch
            </DialogTitle>
            <DialogDescription style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }} className="text-lg">
              I'd love to hear from you! Let's connect and discuss opportunities.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6" style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}>
            <div className="grid gap-4 max-w-lg mx-auto">
              <Card 
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer hover:bg-accent/50 rounded-xl" 
                onClick={() => window.location.href = 'tel:+918291075009'}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg">Phone</h3>
                    <p className="text-muted-foreground">
                      +91 8291075009
                    </p>
                  </div>
                </div>
              </Card>

              <Card 
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer hover:bg-accent/50 rounded-xl" 
                onClick={() => window.location.href = 'mailto:rahuljiandani03@gmail.com'}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg">Email</h3>
                    <p className="text-muted-foreground">
                      rahuljiandani03@gmail.com
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card 
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer hover:bg-accent/50 rounded-xl" 
                onClick={() => window.open('https://www.linkedin.com/in/rahul-jiandani-386b2321a/', '_blank')}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Linkedin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg">LinkedIn</h3>
                    <p className="text-muted-foreground">
                      linkedin.com/in/rahul-jiandani-386b2321a
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card 
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer hover:bg-accent/50 rounded-xl" 
                onClick={() => window.open('https://github.com/RahulJ15', '_blank')}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                    <Github className="w-6 h-6 text-gray-700" />
                  </div>
                  <div>
                    <h3 className="text-lg">GitHub</h3>
                    <p className="text-muted-foreground">
                      github.com/RahulJ15
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card 
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer hover:bg-accent/50 rounded-xl" 
                onClick={() => window.open('https://www.instagram.com/rahul_j03/', '_blank')}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-lg">Instagram</h3>
                    <p className="text-muted-foreground">
                      @rahul_j03
                    </p>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="text-center pt-4">
              <p className="text-muted-foreground">
                Feel free to reach out for collaborations, opportunities, or just to say hello!
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={selectedTab === 'resume'} onOpenChange={(open) => !open && setSelectedTab(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] w-[95vw] sm:w-full mx-auto">
          <DialogHeader>
            <DialogTitle style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }} className="text-3xl">
              Work Experience & Education
            </DialogTitle>
            <DialogDescription style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }} className="text-lg">
              Professional journey, academic background, and career achievements
            </DialogDescription>
          </DialogHeader>
          
          {/* Download Button Moved Up */}
          <div className="text-center py-4 border-b">
            <Button 
              size="lg" 
              className="text-lg px-8"
              onClick={() => window.open('https://drive.google.com/file/d/1WK8eC3o0rf0cIoEV6G3cFpnEQw7zOezp/view?usp=sharing', '_blank')}
            >
              📄 Download Full Resume (PDF)
            </Button>
          </div>
          
          <ScrollArea className="max-h-[50vh] pr-4">
            <div className="space-y-8" style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}>
              

              <div>
                <h3 className="text-2xl mb-4 border-b pb-2">Professional Experience</h3>
                <div className="space-y-6">
                  <Card className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-xl">Consumer Technical Insights (R&D)</h4>
                        <p className="text-lg text-muted-foreground"><strong>Unilever</strong></p>
                      </div>
                      <Badge variant="outline">2025 – Present</Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">
                      Contributed to the development of AI-driven consumer insights platforms by engineering new textual features, automating workflows, and creating interactive Power BI dashboards to enhance claims testing accuracy and decision-making efficiency.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">Python</Badge>
                      <Badge variant="secondary" className="text-xs">Power BI</Badge>
                      <Badge variant="secondary" className="text-xs">Machine Learning</Badge>
                      <Badge variant="secondary" className="text-xs">NLP</Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-xl">Market Research Analyst</h4>
                        <p className="text-lg text-muted-foreground"><strong>Kypsa Analytics (Unilever Partner)</strong></p>
                      </div>
                      <Badge variant="outline">2025 – Present</Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">
                      Specialized in consumer behavior modeling and statistical analysis using survey data. Applied techniques like MaxDiff, T-tests, and Ultimate Choice modeling to uncover drivers of consumer preference and inform product positioning.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">Excel</Badge>
                      <Badge variant="secondary" className="text-xs">Python</Badge>
                      <Badge variant="secondary" className="text-xs">Statistical Modeling</Badge>
                      <Badge variant="secondary" className="text-xs">Data Visualization</Badge>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-xl">Data Engineer Intern</h4>
                        <p className="text-lg text-muted-foreground"><strong>Agilityx.ai</strong></p>
                      </div>
                      <Badge variant="outline">May 2024 – Oct 2024</Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">
                      Built and optimized ML pipelines on Microsoft Azure for large-scale datasets, reducing compute time and costs through ETL optimization and data workflow automation.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">Azure</Badge>
                      <Badge variant="secondary" className="text-xs">ETL</Badge>
                      <Badge variant="secondary" className="text-xs">Data Pipelines</Badge>
                      <Badge variant="secondary" className="text-xs">Optimization</Badge>
                    </div>
                  </Card>
                </div>
              </div>


              <div>
                <h3 className="text-2xl mb-4 border-b pb-2">Education</h3>
                <Card className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-xl">B.Tech in Data Science</h4>
                      <p className="text-lg text-muted-foreground"><strong>SVKM NMIMS Mukesh Patel School of Technology Management and Engineering</strong></p>
                    </div>
                    <Badge variant="outline">2021 - 2025</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    CGPA: 3.52/4
                  </p>
                </Card>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}