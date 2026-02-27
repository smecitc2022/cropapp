import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sprout, ShieldAlert, Droplets, Sun, Wind, X } from 'lucide-react';

const resources = [
  {
    title: "Understanding Soil Health",
    category: "Farming Practices",
    icon: <Sprout className="w-6 h-6 text-emerald-600" />,
    description: "Learn the fundamentals of soil composition, pH levels, and how to naturally enrich your soil for better crop yields.",
    content: "Soil health is the foundation of successful farming. It involves a complex ecosystem of minerals, organic matter, water, air, and countless microorganisms. Key aspects include:\n\n1. pH Levels: Most crops prefer a slightly acidic to neutral pH (6.0 - 7.0). Test your soil regularly and amend with lime to raise pH or sulfur to lower it.\n\n2. Organic Matter: Compost, cover crops, and manure add crucial nutrients and improve soil structure, allowing for better water retention and root growth.\n\n3. Microorganisms: A healthy soil microbiome helps break down organic matter and makes nutrients available to plants. Avoid excessive tilling and harsh chemicals to protect these beneficial organisms.",
    readTime: "5 min read"
  },
  {
    title: "Early Disease Detection",
    category: "Disease Prevention",
    icon: <ShieldAlert className="w-6 h-6 text-rose-600" />,
    description: "A comprehensive guide to spotting the first signs of common fungal and bacterial infections before they spread.",
    content: "Catching crop diseases early is critical for preventing widespread damage. Here is what to look for:\n\n1. Leaf Spots: Look for unusual spots, discoloration, or rings on leaves. Fungal spots often have a distinct margin, while bacterial spots may appear water-soaked.\n\n2. Wilting: If plants wilt despite adequate water, it could indicate a vascular disease or root rot. Check the base of the stem for discoloration.\n\n3. Powdery Growth: White or gray powdery patches on leaves are classic signs of powdery mildew. This often occurs in humid conditions with poor air circulation.\n\nRegular scouting, at least twice a week, is your best defense.",
    readTime: "8 min read"
  },
  {
    title: "Organic Pest Control",
    category: "Organic Farming",
    icon: <BookOpen className="w-6 h-6 text-amber-600" />,
    description: "Discover natural alternatives to chemical pesticides, including companion planting and beneficial insects.",
    content: "Organic pest control focuses on managing pests through ecological means rather than synthetic chemicals.\n\n1. Beneficial Insects: Ladybugs, lacewings, and parasitic wasps are natural predators of common pests like aphids and caterpillars. You can attract them by planting diverse flowers.\n\n2. Companion Planting: Certain plants repel pests or attract beneficial insects. For example, planting marigolds near tomatoes can deter nematodes.\n\n3. Neem Oil: A natural pesticide derived from the neem tree. It disrupts the life cycle of pests at all stages (egg, larvae, adult) and is safe for most beneficial insects when used correctly.",
    readTime: "6 min read"
  },
  {
    title: "Smart Irrigation Techniques",
    category: "Water Management",
    icon: <Droplets className="w-6 h-6 text-blue-600" />,
    description: "Maximize water efficiency and prevent root rot with these modern irrigation strategies.",
    content: "Efficient irrigation saves water and promotes healthier plants.\n\n1. Drip Irrigation: Delivers water directly to the base of the plant, minimizing evaporation and keeping foliage dry (which helps prevent fungal diseases).\n\n2. Soil Moisture Sensors: Take the guesswork out of watering. These sensors tell you exactly when the soil is dry at the root zone.\n\n3. Mulching: Applying a layer of organic mulch helps retain soil moisture, regulates soil temperature, and suppresses weeds.",
    readTime: "7 min read"
  },
  {
    title: "Climate Adaptation Strategies",
    category: "Farming Practices",
    icon: <Sun className="w-6 h-6 text-orange-500" />,
    description: "How to protect your crops from extreme heat, unexpected frosts, and changing weather patterns.",
    content: "As weather patterns become more unpredictable, adaptation is key.\n\n1. Shade Cloths: Protect sensitive crops from intense summer sun and heat stress. They can reduce temperatures by several degrees.\n\n2. Row Covers: Lightweight fabrics that protect against unexpected frosts and can extend the growing season.\n\n3. Crop Diversification: Planting a variety of crops reduces the risk of total failure if one specific crop is severely affected by extreme weather.",
    readTime: "10 min read"
  },
  {
    title: "Air Circulation in Greenhouses",
    category: "Disease Prevention",
    icon: <Wind className="w-6 h-6 text-teal-600" />,
    description: "Prevent powdery mildew and other airborne diseases by optimizing airflow in enclosed growing spaces.",
    content: "Proper air circulation is vital in greenhouse environments to prevent stagnant, humid air that encourages disease.\n\n1. Horizontal Airflow (HAF) Fans: Keep air moving constantly to reduce condensation on leaves and maintain even temperatures.\n\n2. Ventilation: Use roof and side vents to exchange hot, humid inside air with cooler, drier outside air.\n\n3. Plant Spacing: Avoid overcrowding plants. Proper spacing allows air to move freely around each plant, keeping foliage dry.",
    readTime: "4 min read"
  }
];

export default function Education() {
  const [selectedArticle, setSelectedArticle] = useState<typeof resources[0] | null>(null);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Educational Resources</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Empowering farmers with knowledge. Explore our guides on sustainable agriculture, disease prevention, and modern farming techniques.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedArticle(resource)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-pointer group flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
                  {resource.icon}
                </div>
                <span className="text-xs font-medium px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
                  {resource.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                {resource.title}
              </h3>
              <p className="text-slate-600 mb-6 line-clamp-3 flex-grow">
                {resource.description}
              </p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                <span className="text-sm text-slate-500">{resource.readTime}</span>
                <span className="text-sm font-medium text-emerald-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter / More Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-emerald-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/farm/1920/1080?blur=10')] bg-cover bg-center opacity-10" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Want more farming tips?</h2>
            <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
              Join our community of modern farmers and get weekly insights on crop health, organic methods, and market trends delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-emerald-700 text-white placeholder:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-400 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    {selectedArticle.icon}
                  </div>
                  <div>
                    <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
                      {selectedArticle.category}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900">
                      {selectedArticle.title}
                    </h2>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto">
                <div className="prose prose-emerald max-w-none">
                  <p className="text-lg text-slate-600 font-medium mb-6">
                    {selectedArticle.description}
                  </p>
                  <div className="space-y-4 text-slate-700 leading-relaxed whitespace-pre-line">
                    {selectedArticle.content}
                  </div>
                </div>
              </div>
              
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
                <span className="text-sm text-slate-500 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  {selectedArticle.readTime}
                </span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-colors"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
