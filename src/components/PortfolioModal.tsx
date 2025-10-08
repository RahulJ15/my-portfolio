import { motion, AnimatePresence }  from "framer-motion";

import { useEffect, useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ExternalLink, Calendar, Tag, X, Github, ChevronDown, ChevronUp } from 'lucide-react';

const FONT_FAMILY = "'Apple Garamond ITC', Georgia, serif";

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  date: string;
  tags: string[];
  link?: string;
  paperLink?: string;
  certificateLink?: string;
  status?: 'Completed' | 'In Progress' | 'Published';
  glyph?: string;
  cover?: string;
}

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  items: PortfolioItem[];
  color: string;
}

export function PortfolioModal({ isOpen, onClose, title, items, color }: PortfolioModalProps) {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    if (!isOpen) setExpandedItems(new Set());
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const toggleExpanded = (itemId: number) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 backdrop-blur-md bg-background/80"
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      transition={{ duration: 0.3 }}
    >

      <motion.div 
        className="flex items-center justify-between p-6 border-b bg-background/90 backdrop-blur-sm"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="flex items-center gap-3">
          <h1 
            className="text-3xl" 
            style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}
          >
            {title}
          </h1>
          <Badge style={{ backgroundColor: `${color}20`, color: color }}>
            {items.length} items
          </Badge>
        </div>
        
        <div className="flex items-center gap-3">

          {title === "Projects" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open('https://github.com/RahulJ15?tab=repositories', '_blank')}
              className="flex items-center gap-2 px-4 py-2 text-black hover:text-black hover:bg-gray-100 transition-colors border-2 border-black hover:border-gray-800"
              style={{ 
                fontFamily: "'Apple Garamond ITC', Georgia, serif",
                color: '#000000',
                borderColor: '#000000'
              }}
            >
              <Github className="w-4 h-4" style={{ color: '#000000' }} />
              Show All Projects
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="p-2 hover:bg-accent"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>


      <div className="flex-1 overflow-y-auto p-5" style={{ maxHeight: 'calc(100vh - 120px)' }}>
        <div className="max-w-6xl mx-auto">
          <div className={title === "Magazine" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-4"}>
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="group"
                >
                  <Card 
                    className={`${title === "Magazine" ? "w-full p-4 cursor-pointer" : "h-full p-6"} bg-background/95 backdrop-blur-sm border-2 transition-all duration-300 hover:scale-105 relative overflow-hidden`}
                    style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      filter: 'drop-shadow(0 0 0px rgba(59, 130, 246, 0))',
                      transition: 'all 0.3s ease, filter 0.3s ease',
                      minHeight: title === "Magazine" ? '110px' : '227px'
                    }}
                    onClick={() => {
                      if (title === "Magazine" && item.link) {
                        window.open(item.link, '_blank');
                      }
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.filter = `drop-shadow(0 0 25px ${color}80) drop-shadow(0 0 50px ${color}60)`;
                      e.currentTarget.style.borderColor = `${color}66`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.filter = 'drop-shadow(0 0 0px rgba(59, 130, 246, 0))';
                      e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                    }}
                  >

                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${color}40 0%, transparent 70%)`,
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0, 0.1, 0],
                        rotate: [0, 180, 360]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    
                    {title === "Magazine" ? (

                      <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                          <div className="flex items-start gap-2 mb-2">
                            <div className="text-lg shrink-0">{item.glyph}</div>
                            <div className="flex-1 min-w-0">
                              <h3 
                                className="text-sm group-hover:text-primary transition-colors duration-300 truncate mb-1" 
                                style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}
                              >
                                {item.title}
                              </h3>
                              <div className="text-muted-foreground text-xs leading-tight">
                                <p style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}>
                                  {expandedItems.has(item.id) 
                                    ? item.description 
                                    : item.description.length > 60 
                                      ? `${item.description.substring(0, 60)}...` 
                                      : item.description
                                  }
                                </p>
                                {item.description.length > 60 && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleExpanded(item.id);
                                    }}
                                    className="text-primary hover:text-primary/80 transition-colors mt-1 flex items-center gap-1"
                                    style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}
                                  >
                                    {expandedItems.has(item.id) ? (
                                      <>
                                        <span>Read less</span>
                                        <ChevronUp className="w-3 h-3" />
                                      </>
                                    ) : (
                                      <>
                                        <span>Read more</span>
                                        <ChevronDown className="w-3 h-3" />
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{item.date}</span>
                          </div>
                          
                          <div className="flex items-center gap-1 text-xs text-primary/60">
                            <ExternalLink className="w-3 h-3" />
                            <span>Read</span>
                          </div>
                        </div>
                      </div>
                    ) : (

                      <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div className="text-3xl">{item.glyph}</div>
                            {item.status && (
                              <Badge 
                                variant={item.status === 'Completed' ? 'default' : item.status === 'Published' ? 'secondary' : 'outline'}
                                className="text-xs"
                              >
                                {item.status}
                              </Badge>
                            )}
                          </div>
                          
                          <h3 
                            className="text-lg mb-3 group-hover:text-primary transition-colors duration-300" 
                            style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}
                          >
                            {item.title}
                          </h3>
                          
                          <div className="text-muted-foreground leading-relaxed mb-4 text-xs">
                            <p style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}>
                              {expandedItems.has(item.id) 
                                ? item.description 
                                : item.description.length > 120 
                                  ? `${item.description.substring(0, 120)}...` 
                                  : item.description
                              }
                            </p>
                            {item.description.length > 120 && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleExpanded(item.id);
                                }}
                                className="text-primary hover:text-primary/80 transition-colors mt-2 flex items-center gap-1"
                                style={{ fontFamily: "'Apple Garamond ITC', Georgia, serif" }}
                              >
                                {expandedItems.has(item.id) ? (
                                  <>
                                    <span>Read less</span>
                                    <ChevronUp className="w-3 h-3" />
                                  </>
                                ) : (
                                  <>
                                    <span>Read more</span>
                                    <ChevronDown className="w-3 h-3" />
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="w-3 h-3" />
                              <span>{item.date}</span>
                            </div>

                            {item.paperLink && item.certificateLink ? (
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-xs h-auto p-1 hover:bg-primary/10 text-primary hover:text-primary/80"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(item.paperLink, '_blank');
                                  }}
                                >
                                  <ExternalLink className="w-3 h-3 mr-1" />
                                  Paper
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-xs h-auto p-1 hover:bg-primary/10 text-primary hover:text-primary/80"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(item.certificateLink, '_blank');
                                  }}
                                >
                                  <ExternalLink className="w-3 h-3 mr-1" />
                                  Certificate
                                </Button>
                              </div>
                            ) : item.link && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-xs h-auto p-1 hover:bg-primary/10 text-primary hover:text-primary/80"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(item.link, '_blank');
                                }}
                              >
                                <ExternalLink className="w-3 h-3 mr-1" />
                                View
                              </Button>
                            )}
                          </div>
                          
                          <div className="border-t pt-2">
                            <div className="flex items-center gap-1 mb-1">
                              <Tag className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">Technologies</span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {item.tags.slice(0, 3).map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs py-0 px-2">
                                  {tag}
                                </Badge>
                              ))}
                              {item.tags.length > 3 && (
                                <Badge variant="outline" className="text-xs py-0 px-2">
                                  +{item.tags.length - 3}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}