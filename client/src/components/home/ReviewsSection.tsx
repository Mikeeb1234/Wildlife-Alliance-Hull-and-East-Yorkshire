import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from "@/lib/utils";

interface Review {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
  photoUrl?: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Grace Wilburn",
    date: "13 February 2022",
    rating: 5,
    text: "Amazing dedication to the wildlife, I have handed over a few hedgehogs and always been grateful for the service and advice I have received.",
    photoUrl: "/assets/image_1747657389905.png"
  },
  {
    id: 2,
    name: "Kelly Bullock",
    date: "22 May 2023",
    rating: 5,
    text: "These guys are absolutely amazing! The work they do to help sick and injured wildlife is incredible! Keep up the good work guys!",
    photoUrl: "/assets/image_1747657368246.png"
  },
  {
    id: 3,
    name: "Jane Wilson",
    date: "6 September 2023",
    rating: 5,
    text: "Very helpful, always willing to offer advice even if it means staying up late to talk through what can be done for a sick animal.",
    photoUrl: "/assets/image_1747657328073.png"
  },
  {
    id: 4,
    name: "Mark Thompson",
    date: "31 July 2023",
    rating: 5,
    text: "Rescued a baby pigeon that fell from its nest. They were amazing, took the bird and were very kind. Thank you for the incredible work you do!",
    photoUrl: "/assets/image_1747657341142.png"
  },
  {
    id: 5,
    name: "Sarah Miller",
    date: "15 December 2022",
    rating: 5,
    text: "Found an injured hedgehog in my garden and they responded quickly. Their dedication to these animals is truly inspirational.",
    photoUrl: "/assets/image_1747660440279.png"
  },
  {
    id: 6,
    name: "David Richards",
    date: "3 April 2023",
    rating: 5,
    text: "Called about an injured fox in my neighborhood and they were so helpful with their advice. Wonderful organization that really cares.",
    photoUrl: "/assets/image_1747657303916.png"
  }
];

const ReviewsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextReview = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const activeReview = reviews[activeIndex];

  return (
    <section id="reviews" className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">What People Say</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            Read reviews from people who have worked with us to rescue and rehabilitate wildlife.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-xl bg-white shadow-md">
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3 flex-shrink-0 flex justify-center">
                  <motion.div
                    key={activeReview.id}
                    initial={{ x: direction * 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -direction * 100, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-40 h-40 md:w-full md:h-auto aspect-square relative overflow-hidden rounded-full border-4 border-primary/20"
                  >
                    {activeReview.photoUrl ? (
                      <img 
                        src={activeReview.photoUrl} 
                        alt={`Wildlife photo ${activeReview.id}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                        <i className="fas fa-paw text-primary text-4xl"></i>
                      </div>
                    )}
                  </motion.div>
                </div>
                
                <div className="md:w-2/3 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i 
                        key={i} 
                        className={cn(
                          "fas fa-star mr-1 text-xl",
                          i < activeReview.rating ? "text-yellow-400" : "text-gray-300"
                        )}
                      ></i>
                    ))}
                  </div>
                  
                  <motion.blockquote
                    key={activeReview.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-xl italic text-neutral-700 mb-4 relative"
                  >
                    <i className="fas fa-quote-left text-primary/20 absolute -top-4 -left-2 text-4xl"></i>
                    <p className="relative">"{activeReview.text}"</p>
                  </motion.blockquote>
                  
                  <motion.div
                    key={`author-${activeReview.id}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <p className="font-bold text-primary">{activeReview.name}</p>
                    <p className="text-sm text-neutral-500">{activeReview.date}</p>
                  </motion.div>
                </div>
              </div>
            </div>
            
            <div className="absolute left-0 right-0 bottom-0 p-4 flex justify-center md:justify-end space-x-3">
              <button 
                onClick={prevReview}
                className="w-10 h-10 bg-white rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition duration-300 flex items-center justify-center shadow-sm"
                aria-label="Previous review"
              >
                <i className="fas fa-arrow-left"></i>
              </button>
              <button 
                onClick={nextReview}
                className="w-10 h-10 bg-white rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition duration-300 flex items-center justify-center shadow-sm"
                aria-label="Next review"
              >
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
          
          <div className="mt-8 flex justify-center gap-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > activeIndex ? 1 : -1);
                  setActiveIndex(index);
                }}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300",
                  index === activeIndex ? "bg-primary scale-125" : "bg-primary/30 hover:bg-primary/50"
                )}
                aria-label={`Go to review ${index + 1}`}
              ></button>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <a 
              href="https://www.facebook.com/TheWildlifeAlliance/reviews" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 text-primary hover:text-primary/80 font-medium transition duration-300"
            >
              <i className="fab fa-facebook text-xl"></i>
              <span>Read more reviews on Facebook</span>
              <i className="fas fa-external-link-alt text-sm"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;