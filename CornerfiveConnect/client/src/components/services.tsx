import { Laptop, Gamepad2, CheckCircle, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive software development and mobile gaming solutions tailored to meet diverse business needs and entertainment markets.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Enterprise Software Development */}
          <Card className="border border-gray-200 rounded-2xl hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center">
                  <Laptop className="text-white w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Enterprise Software Development</h3>
                  <p className="text-gray-600">Custom business solutions</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                We specialize in developing and maintaining internal systems for businesses, focusing on CRM and ERP solutions that streamline operations and enhance productivity.
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Customer Relationship Management (CRM)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Enterprise Resource Planning (ERP)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Web & Mobile Applications</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>System Integration & Maintenance</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">React</span>
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Node.js</span>
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Python</span>
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">AWS</span>
              </div>
            </CardContent>
          </Card>
          
          {/* Mobile Game Development */}
          <Card className="bg-gradient-to-br from-gray-900 to-black text-white rounded-2xl hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            <CardContent className="p-8">
              {/* RoHan Style Background */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 right-10 text-6xl font-bold text-red-500 transform rotate-12">M</div>
                <div className="absolute bottom-10 left-10 w-20 h-20 border-2 border-red-500 rounded-full"></div>
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center">
                    <Gamepad2 className="text-white w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Mobile Game Development</h3>
                    <p className="text-gray-300">Global gaming solutions</p>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Our gaming division focuses on developing and globally distributing mobile games across Southeast Asian markets, with expertise in MMORPGs and strategic partnerships.
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-red-500" />
                    <span>RoHan M Global Distribution</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-red-500" />
                    <span>Original Game Development</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-red-500" />
                    <span>Southeast Asian Market Launch</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-red-500" />
                    <span>International Publishing</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm border border-red-500/30">Unity</span>
                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm border border-red-500/30">Unreal Engine</span>
                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm border border-red-500/30">iOS/Android</span>
                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm border border-red-500/30">Global Deploy</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
