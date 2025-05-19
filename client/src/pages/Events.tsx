import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import EmailSubscribe from "@/components/shared/EmailSubscribe";

interface Event {
  id: number;
  title: string;
  date: Date;
  location: string;
  description: string;
  imageUrl: string;
  type: "fundraiser" | "educational" | "community" | "volunteer";
  isFeatured: boolean;
}

const upcomingEvents: Event[] = [
  {
    id: 1,
    title: "Wildlife Open Day",
    date: new Date(2025, 5, 15), // June 15, 2025
    location: "Walkington Community Centre, East Yorkshire",
    description: "Join us for a family-friendly open day with educational displays, wildlife crafts, and the chance to meet some of our rescue team. Learn about local wildlife and how you can help protect it!",
    imageUrl: "/assets/image_1747657341142.png",
    type: "community",
    isFeatured: true
  },
  {
    id: 2,
    title: "Hedgehog Awareness Workshop",
    date: new Date(2025, 5, 28), // June 28, 2025
    location: "Beverly Library, East Yorkshire",
    description: "Learn about hedgehog conservation, how to make your garden hedgehog-friendly, and what to do if you find an injured or orphaned hedgehog.",
    imageUrl: "/assets/image_1747657288199.png",
    type: "educational",
    isFeatured: true
  },
  {
    id: 3,
    title: "Summer Wildlife Festival",
    date: new Date(2025, 7, 10), // August 10, 2025
    location: "Humber Bridge Country Park",
    description: "A day of wildlife celebration with stalls, food, entertainment, and educational talks. All proceeds support our rescue and rehabilitation work.",
    imageUrl: "/assets/image_1747657328073.png",
    type: "fundraiser",
    isFeatured: true
  },
  {
    id: 4,
    title: "Volunteer Training Day",
    date: new Date(2025, 6, 5), // July 5, 2025
    location: "Wildlife Alliance Centre, Walkington",
    description: "Training session for new and existing volunteers covering wildlife handling, feeding techniques, and rescue protocols.",
    imageUrl: "/assets/image_1747657368246.png",
    type: "volunteer",
    isFeatured: false
  },
  {
    id: 5,
    title: "Wildlife Photography Workshop",
    date: new Date(2025, 6, 20), // July 20, 2025
    location: "Tophill Low Nature Reserve",
    description: "Join local wildlife photographer James Wilson for a workshop on capturing beautiful images of local wildlife. Suitable for all skill levels.",
    imageUrl: "/assets/image_1747657389905.png",
    type: "educational",
    isFeatured: false
  },
  {
    id: 6,
    title: "Charity Quiz Night",
    date: new Date(2025, 7, 25), // August 25, 2025
    location: "The King's Arms, Beverley",
    description: "Test your knowledge at our wildlife-themed quiz night. Great prizes, raffle, and a fun evening supporting local wildlife rescue.",
    imageUrl: "/assets/image_1747660440279.png",
    type: "fundraiser",
    isFeatured: false
  }
];

const Events = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  
  const eventsOnSelectedDate = date 
    ? upcomingEvents.filter(event => 
        event.date.getDate() === date.getDate() && 
        event.date.getMonth() === date.getMonth() && 
        event.date.getFullYear() === date.getFullYear())
    : [];
  
  const featuredEvents = upcomingEvents.filter(event => event.isFeatured);
  
  const filteredEvents = selectedType 
    ? upcomingEvents.filter(event => event.type === selectedType)
    : upcomingEvents;

  // Get dates that have events for highlighting on calendar
  const eventDates = upcomingEvents.map(event => new Date(event.date));
  
  // Function to format dates
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 bg-neutral-50">
          <div className="container mx-auto px-4">
            <BackButton />
            
            <div className="mt-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Events & Activities</h1>
              <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-8">
                Join us at our upcoming events to learn about wildlife, support our cause, and connect with like-minded people in the community.
              </p>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Featured Events</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredEvents.map(event => (
                  <Card key={event.id} className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={event.imageUrl} 
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <Badge className="absolute top-3 right-3 bg-primary hover:bg-primary/90">
                        Featured
                      </Badge>
                    </div>
                    <CardContent className="p-5 flex flex-col h-[calc(100%-12rem)]">
                      <div className="mb-2">
                        <Badge variant="outline" className="text-xs px-2 py-1 capitalize">
                          {event.type}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg text-neutral-800 mb-1">{event.title}</h3>
                      <div className="text-sm text-neutral-500 mb-3">
                        <div><i className="far fa-calendar-alt mr-2"></i>{formatDate(event.date)}</div>
                        <div><i className="fas fa-map-marker-alt mr-2"></i>{event.location}</div>
                      </div>
                      <p className="text-sm text-neutral-600 mb-4 flex-grow">{event.description}</p>
                      <Button size="sm" className="mt-auto self-start">
                        <a 
                          href={`https://www.facebook.com/TheWildlifeAlliance/events`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full h-full flex items-center"
                        >
                          Learn More
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary">Find Events</h3>
                  
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">Filter by Type:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge 
                        variant={selectedType === null ? "default" : "outline"} 
                        className="cursor-pointer px-3 py-1"
                        onClick={() => setSelectedType(null)}
                      >
                        All
                      </Badge>
                      <Badge 
                        variant={selectedType === "fundraiser" ? "default" : "outline"} 
                        className="cursor-pointer px-3 py-1"
                        onClick={() => setSelectedType("fundraiser")}
                      >
                        Fundraiser
                      </Badge>
                      <Badge 
                        variant={selectedType === "educational" ? "default" : "outline"} 
                        className="cursor-pointer px-3 py-1"
                        onClick={() => setSelectedType("educational")}
                      >
                        Educational
                      </Badge>
                      <Badge 
                        variant={selectedType === "community" ? "default" : "outline"} 
                        className="cursor-pointer px-3 py-1"
                        onClick={() => setSelectedType("community")}
                      >
                        Community
                      </Badge>
                      <Badge 
                        variant={selectedType === "volunteer" ? "default" : "outline"} 
                        className="cursor-pointer px-3 py-1"
                        onClick={() => setSelectedType("volunteer")}
                      >
                        Volunteer
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Select Date:</h4>
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-md border"
                      modifiers={{
                        event: eventDates
                      }}
                      modifiersStyles={{
                        event: { border: '2px solid #10b981', borderRadius: '50%' }
                      }}
                    />
                  </div>
                  
                  {date && eventsOnSelectedDate.length > 0 ? (
                    <div className="mt-6">
                      <h4 className="font-medium mb-2">Events on {formatDate(date)}:</h4>
                      <div className="space-y-3">
                        {eventsOnSelectedDate.map(event => (
                          <div key={event.id} className="bg-neutral-50 p-3 rounded-md">
                            <h5 className="font-semibold">{event.title}</h5>
                            <p className="text-sm text-neutral-500">
                              <i className="fas fa-map-marker-alt mr-1"></i> {event.location}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : date ? (
                    <div className="mt-6 text-neutral-500 text-center py-3 bg-neutral-50 rounded-md">
                      No events on this date
                    </div>
                  ) : null}
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <h3 className="text-xl font-semibold mb-4 text-primary">All Upcoming Events</h3>
                
                {filteredEvents.length > 0 ? (
                  <div className="space-y-4">
                    {filteredEvents.map(event => (
                      <Card key={event.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
                        <CardContent className="p-0">
                          <div className="flex flex-col md:flex-row">
                            <div className="md:w-1/4 h-full">
                              <img 
                                src={event.imageUrl} 
                                alt={event.title}
                                className="w-full h-48 md:h-full object-cover"
                              />
                            </div>
                            <div className="md:w-3/4 p-5">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h3 className="font-semibold text-lg text-neutral-800">{event.title}</h3>
                                  <div className="text-sm text-neutral-500 mb-3">
                                    <span><i className="far fa-calendar-alt mr-2"></i>{formatDate(event.date)}</span>
                                    <span className="mx-3">|</span>
                                    <span><i className="fas fa-map-marker-alt mr-2"></i>{event.location}</span>
                                  </div>
                                </div>
                                <Badge variant="outline" className="text-xs px-2 py-1 capitalize">
                                  {event.type}
                                </Badge>
                              </div>
                              <p className="text-sm text-neutral-600 mb-4">{event.description}</p>
                              <Button size="sm" className="mt-2">
                                <a 
                                  href={`https://www.facebook.com/TheWildlifeAlliance/events`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full h-full flex items-center"
                                >
                                  Learn More
                                </a>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="bg-neutral-50 p-8 rounded-lg text-center">
                    <i className="far fa-calendar-times text-neutral-400 text-4xl mb-4"></i>
                    <h4 className="text-lg font-medium mb-2">No events found</h4>
                    <p className="text-neutral-500">
                      Try selecting a different event type or check back later for updates.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-16 max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-3 text-primary font-heading">Host Your Own Fundraiser</h2>
                <p className="text-neutral-700">
                  Want to organize your own event to support The Wildlife Alliance? We'd love to hear from you!
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <i className="fas fa-calendar-check text-primary text-xl"></i>
                  </div>
                  <h3 className="font-semibold mb-2">School Events</h3>
                  <p className="text-sm text-neutral-600">
                    Organize a wildlife day at your school with educational activities and fundraising.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <i className="fas fa-store text-primary text-xl"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Community Sales</h3>
                  <p className="text-sm text-neutral-600">
                    Hold a bake sale, craft fair, or jumble sale and donate the proceeds to wildlife rescue.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <i className="fas fa-running text-primary text-xl"></i>
                  </div>
                  <h3 className="font-semibold mb-2">Sponsored Activities</h3>
                  <p className="text-sm text-neutral-600">
                    Take on a challenge like a run, walk, or swim and collect sponsorships.
                  </p>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <Button asChild className="bg-primary hover:bg-primary/90 px-6">
                  <a 
                    href="mailto:wildlifealliance22@outlook.com?subject=Fundraising%20Enquiry"
                  >
                    Contact Us About Fundraising
                  </a>
                </Button>
              </div>
            </div>

            <div className="mt-16 bg-neutral-50 p-8 rounded-xl max-w-4xl mx-auto">
              <EmailSubscribe 
                title="Stay Updated"
                description="Subscribe to our newsletter to receive event updates, wildlife news, and more."
                buttonText="Subscribe"
                includeName={true}
                className="max-w-xl mx-auto"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Events;