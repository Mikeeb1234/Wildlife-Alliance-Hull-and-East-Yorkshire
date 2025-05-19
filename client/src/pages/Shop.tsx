import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/shared/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const shopItems = [
  {
    id: 1,
    name: "Wildlife Alliance T-Shirt",
    price: 18.99,
    image: "/assets/image_1747657389905.png",
    category: "Clothing",
    description: "100% organic cotton t-shirt with our logo. Available in multiple sizes and colors.",
    isFeatured: true
  },
  {
    id: 2,
    name: "Hedgehog Garden Ornament",
    price: 24.99,
    image: "/assets/image_1747657288199.png",
    category: "Garden",
    description: "Hand-painted ceramic hedgehog ornament for your garden. Weather-resistant and adorable!",
    isFeatured: true
  },
  {
    id: 3,
    name: "Wildlife Educational Book",
    price: 12.50,
    image: "/assets/image_1747657328073.png",
    category: "Books",
    description: "Illustrated guide to local wildlife in East Yorkshire. Great for children and adults alike.",
    isFeatured: true
  },
  {
    id: 4,
    name: "Deer Print Tote Bag",
    price: 9.99,
    image: "/assets/image_1747657341142.png",
    category: "Accessories",
    description: "Reusable tote bag with a beautiful deer print. Perfect for shopping and everyday use.",
    isFeatured: false
  },
  {
    id: 5,
    name: "Wildlife Alliance Mug",
    price: 7.99,
    image: "/assets/image_1747660440279.png",
    category: "Homeware",
    description: "Ceramic mug featuring our logo and wildlife silhouettes. Dishwasher safe.",
    isFeatured: false
  },
  {
    id: 6,
    name: "Bird Feeder Kit",
    price: 15.99,
    image: "/assets/image_1747657303916.png",
    category: "Garden",
    description: "DIY bird feeder kit with seeds included. Help local birds and enjoy watching them in your garden!",
    isFeatured: false
  }
];

const Shop = () => {
  const featuredItems = shopItems.filter(item => item.isFeatured);
  const otherItems = shopItems.filter(item => !item.isFeatured);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-12 bg-neutral-50">
          <div className="container mx-auto px-4">
            <BackButton />
            
            <div className="mt-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Wildlife Alliance Shop</h1>
              <p className="max-w-3xl mx-auto text-lg text-neutral-700 mb-8">
                Browse our selection of merchandise and gifts. All proceeds support our wildlife rescue and rehabilitation work.
              </p>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-3xl mx-auto mb-10">
                <h2 className="text-lg font-medium text-yellow-800 mb-2">Coming Soon!</h2>
                <p className="text-yellow-700">
                  Our online shop is currently under development. Please check back soon or visit our Facebook page for updates on merchandise availability.
                </p>
                <div className="mt-4">
                  <a
                    href="https://www.facebook.com/TheWildlifeAlliance"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                  >
                    <i className="fab fa-facebook-square mr-2 text-xl"></i>
                    Visit our Facebook Page
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Featured Items</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredItems.map(item => (
                  <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <Badge className="absolute top-3 right-3 bg-primary hover:bg-primary/90">
                        Featured
                      </Badge>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg text-neutral-800">{item.name}</h3>
                        <span className="font-bold text-primary">£{item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-neutral-600 mb-4">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <Badge variant="outline" className="text-xs px-2 py-1">
                          {item.category}
                        </Badge>
                        <Button size="sm" disabled className="text-sm">
                          Coming Soon
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-primary font-heading">Other Items</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherItems.map(item => (
                  <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg text-neutral-800">{item.name}</h3>
                        <span className="font-bold text-primary">£{item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-neutral-600 mb-4">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <Badge variant="outline" className="text-xs px-2 py-1">
                          {item.category}
                        </Badge>
                        <Button size="sm" disabled className="text-sm">
                          Coming Soon
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mt-16 bg-white p-8 rounded-xl shadow-sm max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-4 text-primary font-heading">Ways to Purchase</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="fas fa-calendar-alt text-primary"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Visit our stalls at local events</h3>
                    <p className="text-neutral-700">
                      We regularly attend local fairs, markets, and community events where you can purchase our merchandise directly.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="fas fa-map-marker-alt text-primary"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Visit our rehabilitation center</h3>
                    <p className="text-neutral-700">
                      When visiting our center by appointment, you can browse a selection of merchandise in our small gift shop.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="fas fa-envelope text-primary"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Contact us directly</h3>
                    <p className="text-neutral-700">
                      For specific merchandise inquiries, please email us at <a href="mailto:wildlifealliance22@outlook.com" className="text-primary hover:underline">wildlifealliance22@outlook.com</a>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;