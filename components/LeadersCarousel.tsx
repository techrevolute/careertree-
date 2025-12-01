
import React, { useRef } from 'react';
import { Leader } from '../types';
import { BackIcon } from './IconComponents'; // Reusing BackIcon for arrows

interface LeadersCarouselProps {
    leaders: Leader[];
}

const LeadersCarousel: React.FC<LeadersCarouselProps> = ({ leaders }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    if (!leaders || leaders.length === 0) {
        return null;
    }

    return (
        <div className="p-6 bg-white rounded-2xl shadow-lg mt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Inspiration from Great Leaders</h2>
            <div className="relative">
                <button 
                    onClick={() => scroll('left')} 
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/70 hover:bg-white rounded-full p-2 shadow-md disabled:opacity-0"
                    aria-label="Previous Leader"
                >
                    <BackIcon className="w-6 h-6 text-gray-700" />
                </button>
                <div 
                    ref={scrollContainerRef} 
                    className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-6 p-2"
                    style={{ scrollbarWidth: 'none' }}
                >
                    {leaders.map((leader, index) => (
                        <div key={index} className="flex-shrink-0 w-4/5 md:w-1/2 lg:w-1/3 snap-center">
                            <div className="bg-stone-100 rounded-xl p-4 h-full flex flex-col items-center text-center">
                                <img 
                                    src={`https://picsum.photos/seed/${leader.name.replace(/\s+/g, '')}/200`} 
                                    alt={leader.name} 
                                    className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-white shadow-md"
                                />
                                <h3 className="font-bold text-lg text-gray-800">{leader.name}</h3>
                                <p className="text-sm text-gray-500 italic mb-3">"{leader.bio}"</p>
                                <p className="text-sm text-gray-700 flex-grow"><span className="font-semibold">Notable Achievement:</span> {leader.achievement}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <button 
                    onClick={() => scroll('right')} 
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/70 hover:bg-white rounded-full p-2 shadow-md disabled:opacity-0"
                    aria-label="Next Leader"
                >
                    <BackIcon className="w-6 h-6 text-gray-700 transform rotate-180" />
                </button>
            </div>
        </div>
    );
};

export default LeadersCarousel;
