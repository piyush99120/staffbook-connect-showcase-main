import { Button } from "@/components/ui/button";

const FinalCTASection = () => {
  return (
    <section className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>
      </div>
      
      <div className="container mx-auto max-w-4xl px-4 relative z-10">
        <div className="text-center animate-fade-in-up">
          <h2 className="heading-xl text-white mb-6 leading-tight">
            Your Network Awaits
          </h2>
          
          <p className="subheading text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of professionals who are already building meaningful connections, sharing insights, and growing their careers on Staffbook.
          </p>

          <div className="space-y-4 mb-12">
            <div className="flex flex-wrap justify-center gap-8 text-white/90">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="font-semibold">Free to join</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
                </svg>
                <span className="font-semibold">10K+ professionals</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
                <span className="font-semibold">Instant connections</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-white text-staffbook-blue border-2 border-white hover:bg-white/90 hover:text-staffbook-blue shadow-hover group min-w-[200px]"
            >
              Get Started
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="text-white border-2 border-white bg-transparent hover:bg-white/10 hover:text-white transition-all min-w-[200px]"
            >
              Login
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-white/70 text-sm">
              Already have an account? <button className="text-white font-semibold hover:underline">Sign in here</button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;