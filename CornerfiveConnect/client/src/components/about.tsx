import { Lightbulb, Globe, Handshake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About CORNERFIVE</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a Singapore-based technology company focused on delivering innovative software solutions and mobile gaming experiences to businesses and consumers worldwide.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              CORNERFIVE operates in the field of Software Development and Applications. We create robust internal systems like CRM (Customer Relationship Management) and ERP (Enterprise Resource Planning) tools for businesses, available both on web and mobile platforms.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Beyond enterprise solutions, we're expanding into the mobile gaming industry with plans to launch our own games across Southeast Asian markets, building on our successful global distribution of RoHan M.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500">2020</div>
                <div className="text-gray-600">Established</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500">5+</div>
                <div className="text-gray-600">Countries Served</div>
              </div>
            </div>
          </div>
          
          {/* Company Values */}
          <div className="space-y-6">
            <Card className="shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                    <Lightbulb className="text-white w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-semibold">Innovation</h4>
                </div>
                <p className="text-gray-600">Cutting-edge solutions that drive business transformation and gaming excellence.</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                    <Globe className="text-white w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-semibold">Global Reach</h4>
                </div>
                <p className="text-gray-600">Expanding our presence across Asia-Pacific with strategic partnerships worldwide.</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Handshake className="text-white w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-semibold">Partnership</h4>
                </div>
                <p className="text-gray-600">Building lasting relationships with clients and partners for mutual success.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
