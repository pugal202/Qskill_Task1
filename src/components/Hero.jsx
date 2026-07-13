function Hero() {
  return (
    <section className="bg-gradient-to-r from-orange-50 via-white to-orange-100 py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

        {/* Left Content */}
        <div className="lg:w-1/2">

          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            🚀 India's Most Loved Coding Platform
          </span>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Learn Coding.
            <br />
            Build Projects.
            <br />
            <span className="text-orange-500">
              Get Your Dream Job.
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            Master Full Stack Development, DSA, AI, Machine Learning,
            and crack interviews at top product companies.
          </p>

          <div className="flex flex-wrap gap-5 mt-8">

            <button className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-600 transition-all duration-300 hover:scale-105">
              Explore Courses
            </button>

            <button className="border-2 border-orange-500 text-orange-500 px-8 py-4 rounded-xl font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300 hover:scale-105">
              Book Free Demo
            </button>

          </div>

          {/* Statistics */}
          <div className="flex gap-10 mt-12 flex-wrap">

            <div>
              <h2 className="text-3xl font-bold text-orange-500">50K+</h2>
              <p className="text-gray-600">Students</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-orange-500">1000+</h2>
              <p className="text-gray-600">Hiring Partners</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-orange-500">95%</h2>
              <p className="text-gray-600">Placement Rate</p>
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div className="lg:w-1/2 flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
            alt="Student Coding"
            className="rounded-3xl shadow-2xl hover:scale-105 transition-all duration-500"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;