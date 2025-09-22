import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="pt-20 pb-16 tech-bg min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gray-50 rounded-full px-4 py-2 text-sm font-medium text-gray-600">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>Based in Singapore</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="gradient-text">CORNERFIVE</span><br />
                <span className="text-gray-700">PTE. LTD.</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Pioneering software development and mobile gaming solutions for global enterprises and consumers.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollToSection('services')}
                className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors inline-flex items-center justify-center space-x-2"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button 
                onClick={() => scrollToSection('contact')}
                variant="outline"
                className="border-2 border-black text-black px-8 py-4 rounded-lg font-semibold hover:bg-black hover:text-white transition-colors inline-flex items-center justify-center space-x-2"
              >
                <span>Get in Touch</span>
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gray-50 rounded-2xl p-8 relative overflow-hidden">
              {/* Code/Tech Visual */}
              <div className="space-y-4 text-sm font-mono text-gray-400">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                  <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                </div>
                <div className="space-y-2">
                  <div className="text-gray-600">// Enterprise Solutions</div>
                  <div><span className="text-blue-600">class</span> <span className="text-purple-600">CRMSystem</span> {"{}"}</div>
                  <div className="ml-4">customerManagement();</div>
                  <div className="ml-4">salesTracking();</div>
                  <div>{"}"}</div>
                  <div className="mt-4 text-gray-600">// Mobile Gaming</div>
                  <div><span className="text-green-600">function</span> <span className="text-blue-600">launchGame</span>() {"{}"}</div>
                  <div className="ml-4">globalDistribution();</div>
                  <div className="ml-4">playerEngagement++;</div>
                  <div>{"}"}</div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-black/5 rounded-full animate-pulse-slow"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-red-500/10 rounded-full animate-float"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
