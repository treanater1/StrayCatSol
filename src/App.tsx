import React, { useState, useEffect, useRef } from 'react';
import { Heart, Camera, Music, VolumeX, Globe, Twitter } from 'lucide-react';
import meowSound from './meow.mp3';


interface CatPhoto {
  id: number;
  url: string;
  liked: boolean;
  likeCount: number;
}

const mockPhotos: CatPhoto[] = [
  {
    id: 1,
    url: '/photo_2_2024-12-14_14-28-46.jpg',
    liked: false,
    likeCount: 5
  },
  {
    id: 2,
    url: '/photo_6_2024-12-14_14-28-46.jpg',
    liked: true,
    likeCount: 20
  },
  {
    id: 3,
    url: '/photo_7_2024-12-14_14-28-46.jpg',
    liked: false,
    likeCount: 11
  },
  {
    id: 4,
    url: '/photo_8_2024-12-14_14-28-46.jpg',
    liked: true,
    likeCount: 22
  },
  {
    id: 5,
    url: '/photo_9_2024-12-14_14-28-46.jpg',
    liked: false,
    likeCount: 9
  },
  {
    id: 6,
    url: '/photo_14_2024-12-14_14-28-46.jpg',
    liked: true,
    likeCount: 16
  },
  {
    id: 7,
    url: '/photo_21.jpeg',
    liked: false,
    likeCount: 19
  }
];

function App() {
  const [photos, setPhotos] = useState<CatPhoto[]>(mockPhotos);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) {
      const element = new Audio(meowSound);
      element.loop = true;
      element.volume = 0.6;
      audioRef.current = element;
    }

    const element = audioRef.current;
    if (!element) return;

    if (isPlaying) {
      element.pause();
      setIsPlaying(false);
      return;
    }

    element
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => {
        console.error('Audio play error:', err);
      });
  };

  const toggleLike = (photoId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotos(prevPhotos =>
      prevPhotos.map(photo => {
        if (photo.id === photoId) {
          return {
            ...photo,
            liked: !photo.liked,
            likeCount: photo.liked ? photo.likeCount - 1 : photo.likeCount + 1
          };
        }
        return photo;
      }
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="w-12"></div>
            <div className="flex items-center space-x-4">
              <Camera className="h-8 w-8 text-orange-500" />
              <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900">Stray Hearts</h1>
                <p className="text-sm text-gray-500">Photography for Stray Cats</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMusic}
                className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                  isPlaying 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-500'
                }`}
                title={isPlaying ? 'stop music' : 'play music'}
                aria-label={isPlaying ? 'stop music' : 'play music'}
              >
                {isPlaying ? (
                  <VolumeX className="h-5 w-5" />
                ) : (
                  <Music className="h-5 w-5" />
                )}
              </button>
              <a
                href="https://pump.fun/profile/B7Ss1UGSsX7kv93sJ32fHxJrdYiWXqUhEi9g8AoY8Fqv" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-500"
                title="website"
                aria-label="website"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="https://x.com/anyStrayCat"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-500"
                title="Twitter profile"
                aria-label="Twitter profile"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Every Stray Has a
            <span className="text-orange-500"> Story</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Capturing the beauty, resilience, and unique personalities of stray cats through photography. 
            Each image tells a story of survival, hope, and the unconditional love these amazing creatures deserve.
          </p>
          <button 
            onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Explore Gallery
          </button>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-7xl mx-auto">
          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {photos.map((photo, index) => (
              <div
                key={photo.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={photo.url}
                    alt="Stray cat"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Like Button */}
                <div className="absolute top-3 right-3">
                  <button
                    onClick={(e) => toggleLike(photo.id, e)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                      photo.liked 
                        ? 'bg-red-500 text-white' 
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${photo.liked ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">{photo.likeCount}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Camera className="h-8 w-8 text-orange-500" />
            <h3 className="text-2xl font-bold">Stray Hearts</h3>
          </div>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Dedicated to capturing and sharing the stories of stray cats, raising awareness about their needs, 
            and celebrating their resilience and beauty.
          </p>
          <div className="border-t border-gray-800 pt-6">
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;