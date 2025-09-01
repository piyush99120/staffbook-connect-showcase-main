import storiesImage from "@/assets/Stories.jpg"; // your single combined image

const StoriesSection = () => {
  return (
    <section className="py-16 bg-light-gray/50">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Heading */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="heading-lg bg-gradient-to-r from-[#7268E1] to-[#9B34A4] bg-clip-text text-transparent mb-4">
            Share Your Story
          </h2>
          <p className="subheading text-muted-foreground max-w-2xl mx-auto">
            Connect with your network through authentic moments. Share your professional journey instantly.
          </p>
        </div>

        {/* Stories Image (replaces loop) */}
        <div className="flex justify-center mb-8 animate-fade-in-up">
          <img
            src={storiesImage}
            alt="Stories Section"
            className="w-full max-w-3xl rounded-lg" 
          />
        </div>

        {/* Footer Text */}
        <div className="text-center">
          <p className="text-muted-foreground font-medium">
            Share your moments instantly
          </p>
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;
