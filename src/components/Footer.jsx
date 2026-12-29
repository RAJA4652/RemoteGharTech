// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <>
//       <footer className="site-footer">
//         <div className="footer-main section-wrap">
//           <div className="footer-brand">
//             <Link className="brand" to="/">
//               <img src="/assets/logo.png" alt="RemoteGharTech AI logo" />
//               <span>remoteghar<span className="brand-accent">tech</span><small>Ideas into impact</small></span>
//             </Link>
//             <p>Thoughtful digital solutions for businesses ready to move forward.</p>
//           </div>
//           <div className="footer-links">
//             <div>
//               <b>Explore</b>
//               <Link to="/services">Services</Link>
//               <Link to="/about">About us</Link>
//               <Link to="/pricing">Pricing</Link>
//               <Link to="/terms">Terms &amp; Conditions</Link>
//             </div>
//             <div>
//               <b>Get in touch</b>
//               <a href="tel:+917250135815">+91 72501 35815</a>
//               <a href="mailto:tech@team.remoteghar.com">tech@team.remoteghar.com</a>
//               <a href="https://wa.me/917250135815" target="_blank" rel="noopener noreferrer">WhatsApp us ↗</a>
//             </div>
//           </div>
//         </div>
//         <div className="footer-bottom section-wrap">
//           <span>© {new Date().getFullYear()} RemotegharTech. Made with intention.</span>
//           <span>Digital, made personal.</span>
//         </div>
//       </footer>
//       <a className="whatsapp-float" href="https://wa.me/917250135815" target="_blank" rel="noopener noreferrer" aria-label="Chat with RemotegharTech on WhatsApp">
//         <img src="/assets/whatsapp.svg" alt="" />
//       </a>
//     </>
//   );
// }











import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import logo from "../../assets/logo.png";
import watsappLogo from "../../assets/watsappLogo.svg";
import InstaLogo from "../../assets/InstaLogo.svg";
import LinkdinLogo from "../../assets/LinkdinLogo.svg";






/* =====================
   Animation Variants
===================== */
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};



const Footer = () => {
  const company = [
    "About Us",
    "Our Team",
    "Career",
    "Enquire",
    "Confidentiality",
    "Partner with Us",
    "Testimonial",
  ];

  const services = [
    "Website Development",
    "Web3 Development",
    "App Development",
    "game Development",
    "Video Editing",
    "Adds run Development",
  ];

  const aiServices = [
    "AI Development",
    "Generative AI",
    "LLM Development",
    "AI Consulting",
    "AI Agent Development",
    "AI Chatbot Development",
  ];

  return (
    <>
    <motion.footer
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-gradient-to-b from-[#050816] via-[#081045] to-[#1b2a6b] text-white mt-[2rem] sm:mt-[6rem] md:mt-[8rem] lg:mt-[10rem]"
    >
      <div className="w-full mx-auto px-6 py-10 sm:px-10 sm:py-12 md:py-16 lg:py-20">

        {/* Top Section */}
        <motion.div
          variants={container}
          className="flex flex-col items-start lg:flex-row lg:items-start lg:justify-between gap-8"
        >
          {/* Left */}
          <motion.div variants={fadeUp} className="w-full flex-1">
            <div className="flex items-center">
              {/* LOGO WITH HOVER */}
              <motion.img
                src={logo}
                alt="Dafnax"
                className="h-14 w-auto cursor-pointer object-contain sm:h-16"
                whileHover={{ scale: 1.1, rotate: -1 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <p className="mt-3 text-sm text-gray-200 max-w-md">
              Where Ideas Meet Execution
            </p>

            <div className="flex items-center gap-4 mt-5">
              <motion.a whileHover={{ scale: 1.15 }} href="https://wa.me/8877730018" target="_blank" rel="noopener noreferrer">
                <img src={watsappLogo} alt="WhatsApp logo" className="h-6 w-6 object-contain" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15 }}
                href="#"
              >
                <img src={InstaLogo} alt="Instagram logo" className="h-6 w-6 object-contain" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15 }}
                href="https://www.linkedin.com/company/remotegharaitech/home/"
              >
                <img src={LinkdinLogo} alt="LinkedIn logo" className="h-6 w-6 object-contain" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                target="_blank"
              >
                <svg className="w-6 h-6 text-white hover:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2H21l-6.56 7.5L22.5 22h-6.64l-5.2-6.8L4.5 22H2l7.02-8.02L1.5 2h6.8l4.7 6.2L18.244 2z" />
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15 }}
                href="  https://www.google.com/maps/@30.7094727,76.6950896,335a,75y,163.14h,90t/data=!3m7!1e1!3m5!1sKGeSsK5ys4SHpDwiHo6A-g!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3DKGeSsK5ys4SHpDwiHo6A-g%26yaw%3D163.14276!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 1 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </motion.a>
            </div>
          </motion.div>

          {/* Locations */}
          <motion.div variants={fadeUp} className="flex-shrink-0 flex gap-4">
            <div className="hidden md:block border border-gray-500 rounded-lg p-4 w-40">
              <h4 className="font-semibold text-white">India</h4>
              <p className="text-sm text-gray-300 mt-2">
                Mohali, officially Sahibzada Ajit Singh Nagar  district in Punjab, India,
              </p>
            </div>

          </motion.div>
        </motion.div>

        <div className="border-t border-gray-600/30 my-8" />

        {/* Links */}
        <motion.div
          variants={container}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <motion.div variants={fadeUp}>
            <h5 className="text-lg mb-4">Company</h5>
            <ul className="space-y-3 text-gray-300 text-sm">
              {company.map((c) => (
                <li key={c} className="hover:text-white cursor-pointer">
                  {c === "About Us" ? <Link to="/about">{c}</Link> : c}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h5 className="text-lg mb-4">Services</h5>
            <ul className="space-y-3 text-gray-300 text-sm">
              {services.map((s) => (
                <li key={s} className="hover:text-white cursor-pointer">{s}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h5 className="text-lg mb-4">AI Services</h5>
            <ul className="space-y-3 text-gray-300 text-sm">
              {aiServices.map((a) => (
                <li key={a} className="hover:text-white cursor-pointer">{a}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h5 className="text-lg mb-4">Connect</h5>
            <div className="text-sm text-gray-300 space-y-3">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:tech@team.remoteghar.com?subject=Quote Request&body=Hello RemoteGhrTech Team">
                  tech@team.remoteghar.com
                </a>
              </div>

              <div className="flex items-center gap-2">

                <span>Mon – Fri, 10am – 7pm</span>
              </div>

              <div className="pt-2">
                <a href="https://wa.me/917250135815" target="_blank" rel="noopener noreferrer">
                  <button className="px-8 py-3 bg-white text-[#0b1a3a] hover:bg-blue-400 rounded-md">
                    Contact Us
                  </button>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-20 text-center text-sm text-gray-300   "
        >
          © 2026 RemotegharTech. Made with intention..
        </motion.div>
      </div>
    </motion.footer>
      <a className="whatsapp-float" href="https://wa.me/917250135815" target="_blank" rel="noopener noreferrer" aria-label="Chat with RemotegharTech on WhatsApp">
        <svg className="whatsapp-float-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.625 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" fill="currentColor"/>
          <path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654A11.882 11.882 0 0 0 12.045 23.794h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.463 3.488 11.815 11.815 0 0 0 12.05 0Zm.001 21.793h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374A9.86 9.86 0 0 1 2.167 11.901c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884Z" fill="currentColor"/>
        </svg>
      </a>
    </>
  );
};


export default Footer;



