"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { menuItems } from "@/lib/data";

export default function Home() {
  const featuredItems = menuItems.filter((item) => item.tags.includes("bestseller")).slice(0, 3);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <Image
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop"
            alt="Cafe Interior"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6"
          >
            Experience the Art of Coffee
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light mb-10 text-stone-200"
          >
            Premium beans, cozy vibes, and unforgettable moments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/menu"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-colors inline-flex items-center gap-2"
            >
              Order Now <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-stone-800 mb-4">Our Favorites</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Handpicked selections that our customers love the most.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-stone-800">{item.name}</h3>
                  <span className="text-orange-600 font-bold">₹{item.price}</span>
                </div>
                <p className="text-stone-600 text-sm mb-4">{item.description}</p>
                <button className="w-full py-2 border border-stone-300 rounded-lg text-stone-600 hover:bg-stone-50 transition-colors">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/menu" className="text-orange-600 font-medium hover:underline inline-flex items-center gap-1">
            View Full Menu <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* About Teaser */}
      <section className="bg-stone-900 text-white py-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e7385a861?q=80&w=800&auto=format&fit=crop"
                alt="Coffee Brewing"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-serif font-bold mb-6">Brewed with Passion</h2>
            <p className="text-stone-300 mb-6 leading-relaxed">
              We believe that every cup tells a story. From sourcing the finest beans from sustainable farms to the precise art of roasting and brewing, our journey is dedicated to perfection.
            </p>
            <Link
              href="/about"
              className="inline-block border border-white px-8 py-3 rounded-full hover:bg-white hover:text-stone-900 transition-colors"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
