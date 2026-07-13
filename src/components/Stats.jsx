function Stats() {
  const stats = [
    {
      number: "50K+",
      title: "Students Trained",
    },
    {
      number: "1000+",
      title: "Hiring Partners",
    },
    {
      number: "95%",
      title: "Placement Rate",
    },
    {
      number: "4.8★",
      title: "Student Rating",
    },
  ];

  return (
    <section
  className="bg-orange-500 py-16"
>
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="text-center text-white"
            >
              <h2 className="text-5xl font-bold">
                {item.number}
              </h2>

              <p className="mt-3 text-lg">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;