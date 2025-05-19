import foxImage from '../../assets/fox.png';
import birdImage from '../../assets/bird.png';
import chicksImage from '../../assets/chicks.png';
import starlingsImage from '../../assets/starlings.png';
import fox2Image from '../../assets/fox2.png';
import catImage from '../../assets/cat.png';
import crowImage from '../../assets/crow.png';
import fox3Image from '../../assets/fox3.png';
import ducklingsImage from '../../assets/ducklings.png';

const GallerySection = () => {
  return (
    <section id="gallery" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary font-heading">Photo Gallery</h2>
          <p className="max-w-3xl mx-auto text-lg text-neutral-700">
            A glimpse into our wildlife rescue and rehabilitation work in East Yorkshire.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Gallery Image 1 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={foxImage} 
              alt="Rescued fox cub in rehabilitation" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 2 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={birdImage} 
              alt="Bird in aviary during rehabilitation" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 3 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={chicksImage} 
              alt="Baby birds being cared for" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 4 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={starlingsImage} 
              alt="Rescued starling chicks" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 5 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={fox2Image} 
              alt="Fox in transport carrier during rescue" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 6 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={catImage} 
              alt="Rescued feral cat receiving care" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 7 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={crowImage} 
              alt="Juvenile crow being rehabilitated" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 8 */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square">
            <img 
              src={fox3Image} 
              alt="Fox recovering in care" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          
          {/* Gallery Image 9 (Additional from the provided images) */}
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300 aspect-square lg:col-span-4 md:col-span-3 sm:col-span-2">
            <img 
              src={ducklingsImage} 
              alt="Rescued ducklings being cared for" 
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-semibold transition duration-300 inline-block">
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
