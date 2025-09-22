import { Building, Flag, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function GlobalPresence() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Global Presence</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Headquartered in Singapore with strategic partnerships and operations spanning across multiple continents.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
          {/* Headquarters */}
          <Card className="col-span-2 bg-gradient-to-br from-black to-gray-800 text-white rounded-xl relative overflow-hidden">
            <CardContent className="p-6">
              <div className="absolute top-4 right-4">
                <Building className="w-8 h-8 text-white/20" />
              </div>
              <div className="relative z-10">
                <h3 className="text-lg font-semibold mb-2">Headquarters</h3>
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span className="font-bold">Singapore</span>
                </div>
                <p className="text-sm text-gray-300">CORNERFIVE PTE. LTD.</p>
                <p className="text-sm text-gray-300">Strategic Asian Hub</p>
              </div>
            </CardContent>
          </Card>
          
          {/* Partner Locations */}
          <Card className="border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-3 bg-red-100 rounded-full flex items-center justify-center">
                <Flag className="w-4 h-4 text-red-500" />
              </div>
              <h4 className="font-semibold mb-1">Korea</h4>
              <p className="text-sm text-gray-500">Gaming Partner</p>
            </CardContent>
          </Card>
          
          <Card className="border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                <Flag className="w-4 h-4 text-blue-500" />
              </div>
              <h4 className="font-semibold mb-1">Japan</h4>
              <p className="text-sm text-gray-500">Tech Alliance</p>
            </CardContent>
          </Card>
          
          <Card className="border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center">
                <Flag className="w-4 h-4 text-green-500" />
              </div>
              <h4 className="font-semibold mb-1">Thailand</h4>
              <p className="text-sm text-gray-500">Regional Office</p>
            </CardContent>
          </Card>
          
          <Card className="border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-3 bg-purple-100 rounded-full flex items-center justify-center">
                <Flag className="w-4 h-4 text-purple-500" />
              </div>
              <h4 className="font-semibold mb-1">Canada</h4>
              <p className="text-sm text-gray-500">Development Hub</p>
            </CardContent>
          </Card>
          
          <Card className="border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-3 bg-indigo-100 rounded-full flex items-center justify-center">
                <Flag className="w-4 h-4 text-indigo-500" />
              </div>
              <h4 className="font-semibold mb-1">USA</h4>
              <p className="text-sm text-gray-500">Market Expansion</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
