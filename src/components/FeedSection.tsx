import feedImage from "@/assets/Frame 1707479972.jpg"; // your single combined image

const FeedSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto max-w-4xl px-4">
        {/* Heading */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="heading-lg bg-gradient-to-r from-[#7268E1] to-[#9B34A4] inline-block text-transparent bg-clip-text mb-4">
            Engage with Content That Matters
          </h2>
          <p className="subheading text-muted-foreground max-w-2xl mx-auto">
            Discover insights, share expertise, and engage with posts from your professional network.
          </p>
        </div>

        {/* Feed Image (replaces card + avatar + post image) */}
        <div className="max-w-2xl mx-auto animate-fade-in-up">
          <img
            src={feedImage}
            alt="Feed Section"
            className="w-full rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default FeedSection;
