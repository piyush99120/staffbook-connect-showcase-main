import { Button } from "@/components/ui/button";
import heroMockup from "@/assets/hero-feed-mockup.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-16 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-6">
              <h1 className="heading-xl text-charcoal">
                Connect. Share. <span className="bg-gradient-to-r from-[#7268E1] to-[#9B34A4] inline-block text-transparent bg-clip-text">Grow.</span>
              </h1>
              <p className="text-body text-muted-foreground leading-relaxed max-w-2xl">
                Join the premier professional networking platform where meaningful connections drive career growth. Share your journey, discover opportunities, and build lasting relationships.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" size="lg" className="group bg-gradient-to-r from-[#7268E1] to-[#9B34A4] text-white hover:opacity-90">
                Sign Up
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button variant="outline" size="lg" className="hover:bg-gradient-to-r hover:from-[#7268E1] hover:to-[#9B34A4] hover:text-white">
                Login
              </Button>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="absolute inset-0 bg-gradient-hero rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
            <div className="staffbook-card rounded-lg p-8 transform hover:scale-105 transition-all duration-500">
              <img 
                src={heroMockup} 
                alt="Staffbook Networking Feed" 
                className="w-full h-auto rounded-lg shadow-card"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;