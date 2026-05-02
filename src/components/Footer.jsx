import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-20 bg-linear-to-t from-zinc-900 to-zinc-800 text-zinc-300">

      <div className="max-w-7xl mx-auto px-10 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        <div>
          <h4 className="text-lg font-semibold text-white mb-5">
            Customer Service
          </h4>
          <ul className="space-y-3 text-sm">
            {["Return & Refund", "Terms & Conditions", "GrocerClub"].map(
              (item) => (
                <li
                  key={item}
                  className="hover:text-emerald-400 cursor-pointer transition"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-white mb-5">
            Company Info
          </h4>
          <ul className="space-y-3 text-sm">
            <li>042-111-476-237</li>
            <li>info@grocerapp.pk</li>
            {["Privacy Policy", "Mobile App", "About Us"].map((item) => (
              <li
                key={item}
                className="hover:text-emerald-400 cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-white mb-5">
            Help & Support
          </h4>
          <ul className="space-y-3 text-sm">
            {["FAQs", "Careers", "Sitemap"].map((item) => (
              <li
                key={item}
                className="hover:text-emerald-400 cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

      


        <div>
          <h4 className="text-lg font-semibold text-white mb-5">
            Download App
          </h4>

          <div className="flex gap-4 mb-6">
            <img
              src="https://www.codot.gov/safety/impaired-driving/planahead/2011-assets/android-market-icon.png/@@images/image"
              alt="Google Play"
              className="w-24 rounded-lg hover:scale-105 transition"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Download_on_the_App_Store_RGB_blk.svg/1280px-Download_on_the_App_Store_RGB_blk.svg.png"
              alt="App Store"
              className="w-24 rounded-lg hover:scale-105 transition"
            />
          </div>

          <h4 className="text-lg font-semibold text-white mb-4">
            We Accept
          </h4>

          <div className="flex flex-wrap gap-4 items-center">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNfhnIiaVwvtOoVBbig5qBEAPbkoTXWFztkw&s" className="h-5" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/2560px-MasterCard_Logo.svg.png" className="h-6" />
            <img src="https://www.clipartmax.com/png/middle/110-1105116_american-express-icon-amex-icon-png.png" className="h-6" />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtiR1bOJuCPBBerw8O7KGTSMmkOsQo8K1OjA&s" className="h-8" />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxVK2Ldio3wbcompe76GCOvyURqeR96FG-Ow&s" className="h-8" />
          </div>
        </div>
      </div>

    
      <div className="border-t border-zinc-700">
        <div className="max-w-7xl mx-auto px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-zinc-400 text-center md:text-left">
            © GROCERAPP (PRIVATE) LIMITED, 2016–2025
          </p>

          <div className="flex gap-4 text-lg">
            {[
              FaFacebookF,
              FaInstagram,
              FaTwitter,
              FaLinkedinIn,
              FaYoutube,
            ].map((Icon, i) => (
              <Icon
                key={i}
                className="cursor-pointer text-zinc-400
                hover:text-emerald-400 transition"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
