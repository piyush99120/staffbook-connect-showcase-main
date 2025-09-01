import explore1 from "@/assets/explore-1.jpg";
import explore2 from "@/assets/explore-2.jpg";
import explore3 from "@/assets/explore-3.jpg";

const ExploreSection = () => {
  const exploreItems = [
    { id: 1, image: explore1, title: "Strategy Meeting" },
    { id: 2, image: explore2, title: "Team Presentation" },
    { id: 3, image: explore3, title: "Creative Workspace" },
    { id: 4, image: explore1, title: "Collaboration" },
    { id: 5, image: explore2, title: "Innovation" },
    { id: 6, image: explore3, title: "Growth" },
    { id: 7, image: explore1, title: "Leadership" },
    { id: 8, image: explore2, title: "Success" },
    { id: 9, image: explore3, title: "Network" },
  ];

  return (
    <section className="py-16 bg-light-gray/30">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Heading */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="heading-lg bg-gradient-to-r from-[#7268E1] to-[#9B34A4] text-transparent bg-clip-text mb-4">
            Discover Trending Ideas
          </h2>
          <p className="subheading text-muted-foreground max-w-2xl mx-auto">
            Explore content that's making waves in your industry. Find inspiration and connect with like-minded professionals.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 animate-fade-in-up">
          {exploreItems.map((item, index) => (
            <div
              key={item.id}
              className="relative group cursor-pointer animate-scale-in"
              style={{
                animationDelay: `${index * 0.1}s`,
                height: "220px", // 🔹 Reduced container height
              }}
            >
              <div className="absolute inset-0 staffbook-card overflow-hidden group-hover:scale-105 rounded-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 rounded-xl"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Section */}
        <div className="text-center">
          <p className="text-muted-foreground font-medium mb-6 ">
            Discover trending ideas and people
          </p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-staffbook-blue rounded-full"></div>
              <span>Trending Now</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Popular Topics</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Rising Stars</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
