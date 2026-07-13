function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer at TCS",
      review:
        "Coding Ninjas helped me improve my coding skills and crack my first job.",
    },
    {
      name: "Priya Verma",
      role: "Frontend Developer at Infosys",
      review:
        "The mentors and projects gave me confidence to face interviews.",
    },
    {
      name: "Aman Gupta",
      role: "SDE at Accenture",
      review:
        "The DSA course and placement support were excellent!",
    },
  ];

  return (
    <section
  className="py-20 bg-white"
>
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Students Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-xl p-6 shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-2xl font-bold text-orange-500">
                {review.name}
              </h3>

              <p className="text-sm text-gray-500 mb-4">
                {review.role}
              </p>

              <p className="text-gray-700">
                "{review.review}"
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;