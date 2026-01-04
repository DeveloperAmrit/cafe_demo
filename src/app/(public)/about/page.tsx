import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-serif font-bold text-stone-800 mb-6">Our Story</h1>
        <p className="text-xl text-stone-600 leading-relaxed">
          Founded in 2010, Café Demo started with a simple mission: to serve the perfect cup of coffee in a space that feels like home.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative h-[500px] rounded-2xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop"
            alt="Cafe Interior"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-serif font-bold text-stone-800 mb-6">The Philosophy</h2>
          <p className="text-stone-600 mb-6 leading-relaxed">
            We believe in sustainability, quality, and community. Our beans are ethically sourced from small-scale farmers who share our passion for excellence. Every batch is roasted in-house to bring out the unique flavors of the origin.
          </p>
          <p className="text-stone-600 leading-relaxed">
            But it's not just about the coffee. It's about the people. We strive to create an environment where creativity flows, friendships are forged, and memories are made.
          </p>
        </div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-serif font-bold text-stone-800 mb-8">The Ambience</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative h-64 rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=800&auto=format&fit=crop"
              alt="Ambience 1"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop"
              alt="Ambience 2"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="relative h-64 rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
              alt="Ambience 3"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
