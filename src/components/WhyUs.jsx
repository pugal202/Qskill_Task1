function WhyUs() {
  const features = [
    {
      title: "Expert Mentors",
      description: "Learn from experienced software engineers working in top companies.",
    },
    {
      title: "Live Projects",
      description: "Build real-world projects to strengthen your portfolio.",
    },
    {
      title: "Placement Support",
      description: "Get resume reviews, mock interviews, and placement assistance.",
    },
  ];

  return (
    <section
  className="bg-gray-100 py-20"
>
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-bold text-orange-500 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyUs;