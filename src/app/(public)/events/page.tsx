import Image from "next/image";
import { events } from "@/lib/data";
import { Calendar, Clock } from "lucide-react";

export default function EventsPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif font-bold text-stone-800 mb-6">Upcoming Events</h1>
        <p className="text-xl text-stone-600">
          Join us for workshops, tastings, and live music.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row">
            <div className="relative h-64 md:h-auto md:w-1/3">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8 md:w-2/3">
              <h3 className="text-2xl font-serif font-bold text-stone-800 mb-2">{event.title}</h3>
              <p className="text-stone-600 mb-4">{event.description}</p>
              <div className="flex items-center gap-6 text-sm text-stone-500 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
              <button className="bg-stone-800 text-white px-6 py-2 rounded-lg hover:bg-stone-900 transition-colors">
                Book Now {event.price && `- ₹${event.price}`}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
