import fullstack from "../assets/images/fullstack.jpg";
import dsa from "../assets/images/dsa.jpg";
import java from "../assets/images/java.jpg";

function Courses() {
  const courses = [
    {
      title: "Full Stack Web Development",
      duration: "6 Months",
      level: "Beginner to Advanced",
      price: "₹2000",
      image: fullstack,
    },
    {
      title: "Data Structures & Algorithms",
      duration: "4 Months",
      level: "Intermediate",
      price: "₹2999",
      image: dsa,
    },
    {
      title: "Java Programming",
      duration: "3 Months",
      level: "Beginner",
      price: "₹1999",
      image: java,
    },
  ];

  return (
    <section
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Popular Courses
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              {/* Course Image */}
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover"
              />

              {/* Course Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4">
                  {course.title}
                </h3>

                <p className="text-gray-600">
                  <strong>Duration:</strong> {course.duration}
                </p>

                <p className="text-gray-600 mt-2">
                  <strong>Level:</strong> {course.level}
                </p>

                <p className="text-orange-500 text-2xl font-bold mt-4">
                  {course.price}
                </p>

                <button className="w-full mt-6 bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-all duration-300 hover:scale-105">
  Enroll Now
</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;