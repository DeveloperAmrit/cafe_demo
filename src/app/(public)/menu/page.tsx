"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { menuItems } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = ["all", "coffee", "beverage", "dessert", "snack", "bakery"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif font-bold text-stone-800 mb-4">Our Menu</h1>
        <p className="text-stone-600 max-w-2xl mx-auto">
          Explore our wide range of premium coffees, delicious snacks, and mouth-watering desserts.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-medium capitalize transition-all",
              activeCategory === category
                ? "bg-stone-800 text-white shadow-md"
                : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              {item.tags.includes("bestseller") && (
                <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                  Bestseller
                </span>
              )}
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-stone-800 leading-tight">{item.name}</h3>
                <span className="text-orange-600 font-bold">₹{item.price}</span>
              </div>
              <p className="text-stone-500 text-xs mb-4 line-clamp-2">{item.description}</p>
              <button className="w-full py-2 bg-stone-100 text-stone-800 rounded-lg hover:bg-stone-800 hover:text-white transition-colors text-sm font-medium">
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
