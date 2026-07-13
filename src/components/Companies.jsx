import {
  SiGoogle,
  SiMicrosoft,
  SiAmazon,
  SiAdobe,
  SiInfosys,
} from "react-icons/si";
import { FaShoppingCart } from "react-icons/fa";

function Companies() {
  const companies = [
    { name: "Google", icon: <SiGoogle size={50} /> },
    { name: "Microsoft", icon: <SiMicrosoft size={50} /> },
    { name: "Amazon", icon: <SiAmazon size={50} /> },
    { name: "Adobe", icon: <SiAdobe size={50} /> },
    { name: "Infosys", icon: <SiInfosys size={50} /> },
    { name: "Flipkart", icon: <FaShoppingCart size={50} /> },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Our Students Work At
        </h2>

        <p className="text-gray-600 mb-12 text-lg">
          Trusted by the world's leading companies.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {companies.map((company, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col items-center border"
            >
              <div className="text-orange-500 text-5xl mb-3">
                {company.icon}
              </div>

              <p className="mt-4 font-semibold text-gray-800">
                {company.name}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Companies;