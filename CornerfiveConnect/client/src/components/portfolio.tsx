import { MapPin, Users, TrendingUp, Smartphone, Factory } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise through successful enterprise solutions and mobile gaming ventures across global markets.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* RoHan M Feature */}
          <Card className="bg-black rounded-2xl text-white relative overflow-hidden">
            <CardContent className="p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-transparent"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-6">
                  {/* RoHan Logo Style */}
                  <div className="text-4xl font-bold text-white relative">
                    <span className="relative z-10">RoHan</span>
                    <span className="text-red-500 text-6xl absolute -top-2 -right-2 z-0 opacity-50">M</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">RoHan M Global Distribution</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Successfully managing the global distribution of RoHan M, a popular Korean MMORPG mobile game, expanding its reach across international markets with localized content and marketing strategies.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-red-500/30 text-red-400 px-3 py-1 rounded-full text-sm">MMORPG</span>
                  <span className="bg-red-500/30 text-red-400 px-3 py-1 rounded-full text-sm">Global Launch</span>
                  <span className="bg-red-500/30 text-red-400 px-3 py-1 rounded-full text-sm">Multi-language</span>
                </div>
                <div className="text-sm text-gray-400 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Korea, Singapore, Thailand, and expanding
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Enterprise Solutions */}
          <Card className="border border-gray-200 rounded-2xl">
            <CardContent className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Factory className="text-white w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Enterprise Solutions Portfolio</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We've delivered comprehensive CRM and ERP solutions for businesses across various industries, helping them streamline operations and improve efficiency through custom web and mobile applications.
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">CRM Systems</span>
                  </div>
                  <span className="text-sm text-gray-500">15+ Projects</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    <span className="font-medium">ERP Solutions</span>
                  </div>
                  <span className="text-sm text-gray-500">10+ Implementations</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="w-5 h-5 text-purple-500" />
                    <span className="font-medium">Mobile Apps</span>
                  </div>
                  <span className="text-sm text-gray-500">8+ Platforms</span>
                </div>
              </div>
              
              <div className="text-sm text-gray-500 flex items-center">
                <Factory className="w-4 h-4 mr-2" />
                Manufacturing, Healthcare, Finance, Retail
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
