import profileAvatar from "@/assets/profile-avatar.jpg";
import explore1 from "@/assets/explore-1.jpg";
import explore2 from "@/assets/explore-2.jpg";
import explore3 from "@/assets/explore-3.jpg";
import samplePost from "@/assets/sample-post.jpg";

const ProfileSection = () => {
  const profilePosts = [
    { id: 1, image: samplePost },
    { id: 2, image: explore1 },
    { id: 3, image: explore2 },
    { id: 4, image: explore3 },
    { id: 5, image: samplePost },
    { id: 6, image: explore1 },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="heading-lg text-charcoal mb-4">
            Build Your Professional Profile
          </h2>
          <p className="subheading text-muted-foreground max-w-2xl mx-auto">
            Showcase your expertise, connect with industry leaders, and grow your professional network.
          </p>
        </div>

        <div className="max-w-2xl mx-auto animate-fade-in-up">
          <div className="staffbook-card overflow-hidden">
            {/* Profile Header */}
            <div className="relative h-32 bg-gradient-to-r from-[#7268E1] to-[#9B34A4]"></div>
            
            <div className="relative px-8 pb-8">
              {/* Profile Avatar */}
              <div className="absolute -top-16 left-8">
                <div className="w-32 h-32 rounded-full border-6 border-white overflow-hidden shadow-card">
                  <img
                    src={profileAvatar}
                    alt="Jessica Chen"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Profile Info */}
              <div className="pt-20">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
                  <div className="mb-4 sm:mb-0">
                    <h3 className="heading-lg text-charcoal mb-2">Jessica Chen</h3>
                    <p className="subheading text-muted-foreground mb-3">
                      Senior Product Manager at TechCorp
                    </p>
                    <p className="text-body text-charcoal leading-relaxed max-w-md">
                      Passionate about building products that make a difference. Leading cross-functional teams to deliver innovative solutions.
                    </p>
                  </div>
                  
                  {/* Buttons with gradient */}
                  <div className="flex space-x-2">
                    <button className="px-6 py-2 bg-gradient-to-r from-[#7268E1] to-[#9B34A4] text-white rounded-xl font-semibold transition-all hover:opacity-90">
                      Connect
                    </button>
                    <button className="px-6 py-2 border-2 border-transparent bg-gradient-to-r from-[#7268E1] to-[#9B34A4] text-white rounded-xl font-semibold transition-all hover:opacity-90">
                      Message
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center space-x-8 mb-8 pb-6 border-b border-divider">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-charcoal">2.5K</p>
                    <p className="text-sm text-muted-foreground">Connections</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-charcoal">892</p>
                    <p className="text-sm text-muted-foreground">Following</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-charcoal">45</p>
                    <p className="text-sm text-muted-foreground">Posts</p>
                  </div>
                </div>

                {/* Posts Grid */}
                <div className="grid grid-cols-3 gap-2">
                  {profilePosts.map((post, index) => (
                    <div
                      key={post.id}
                      className="aspect-square relative group cursor-pointer animate-scale-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <img
                        src={post.image}
                        alt={`Post ${post.id}`}
                        className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-lg"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-muted-foreground font-medium">
            Build your profile and grow connections
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
