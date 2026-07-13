import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold text-orange-500">
            Coding Ninjas
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            Learn coding from industry experts and build your dream tech career.
          </p>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Courses
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-orange-500 cursor-pointer">
              Full Stack Development
            </li>

            <li className="hover:text-orange-500 cursor-pointer">
              Data Structures & Algorithms
            </li>

            <li className="hover:text-orange-500 cursor-pointer">
              Java Programming
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Company
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-orange-500 cursor-pointer">
              About
            </li>

            <li className="hover:text-orange-500 cursor-pointer">
              Careers
            </li>

            <li className="hover:text-orange-500 cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Follow Us
          </h3>

          <div className="flex gap-5 text-3xl">

            <FaFacebook className="cursor-pointer hover:text-orange-500 transition-all duration-300 hover:scale-125" />

            <FaInstagram className="cursor-pointer hover:text-orange-500 transition-all duration-300 hover:scale-125" />

            <FaLinkedin className="cursor-pointer hover:text-orange-500 transition-all duration-300 hover:scale-125" />

            <FaGithub className="cursor-pointer hover:text-orange-500 transition-all duration-300 hover:scale-125" />

            <FaYoutube className="cursor-pointer hover:text-orange-500 transition-all duration-300 hover:scale-125" />

          </div>
        </div>

      </div>

      <hr className="border-gray-700 my-10" />

      <div className="text-center text-gray-500">
        © 2026 Coding Ninjas Clone | Built with React & Tailwind CSS
      </div>

    </footer>
  );
}

export default Footer;