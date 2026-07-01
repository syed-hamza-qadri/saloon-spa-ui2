import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  ArrowRight,
  Maximize2,
  X,
  Sparkles,
} from "lucide-react";
import {
  SERVICES,
  PRICES,
  GALLERY,
  TESTIMONIALS,
  IMAGES,
  PriceCategory,
  ServiceItem,
} from "./data";
import BookingModal from "./components/BookingModal";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Trigger booking modal with optional preselected service category
  const triggerBooking = (categoryName?: string) => {
    if (categoryName) {
      setSelectedCategory(categoryName);
    } else {
      setSelectedCategory("");
    }
    setBookingOpen(true);
  };

  // Smooth scroll to element by ID
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4FBF4] text-[#1F281E] font-sans antialiased overflow-x-hidden selection:bg-[#E38F3D]/20 selection:text-black">
      {/* 1. HEADER & NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#1F281E] border-b border-[#7B8E77]/10 text-[#E7EBD4] backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo with leafy emblem */}
          <div
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-10 h-10 flex items-center justify-center">
              {/* Dynamic stylized golden leaf logo */}
              <svg
                viewBox="0 0 100 100"
                className="w-8 h-8 text-[#FFEBC4] group-hover:text-[#E38F3D] transition-colors duration-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Left leaf petal */}
                <path d="M 50 15 C 30 35 30 65 50 85 C 30 75 25 55 30 35 Z" fill="currentColor" fillOpacity="0.1" />
                {/* Right leaf petal */}
                <path d="M 50 15 C 70 35 70 65 50 85 C 70 75 75 55 70 35 Z" fill="currentColor" fillOpacity="0.1" />
                {/* Elegant center separation vine */}
                <path d="M 50 15 Q 52 45 50 85" strokeWidth="4" />
              </svg>
            </div>
            <span className="font-serif tracking-[0.25em] text-lg font-medium text-white group-hover:text-[#FFEBC4] transition-colors">
              OKINAWA
            </span>
          </div>

          {/* Center navigation links */}
          <nav className="hidden md:flex items-center gap-12 text-xs font-semibold tracking-[0.2em] text-[#E7EBD4]/80">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-white transition duration-200 uppercase cursor-pointer"
            >
              HOME
            </button>
            <button
              onClick={() => scrollToSection("prices")}
              className="hover:text-white transition duration-200 uppercase cursor-pointer"
            >
              PRICE
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-white transition duration-200 uppercase cursor-pointer"
            >
              ABOUT US
            </button>
          </nav>

          {/* Right Call To Action Button */}
          <div>
            <button
              onClick={() => triggerBooking()}
              className="bg-[#E38F3D] hover:bg-[#d07e32] text-[#1F281E] font-semibold text-xs uppercase tracking-[0.15em] px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-[#E38F3D]/20 transform hover:-translate-y-0.5"
            >
              Book now
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section
        id="home"
        className="relative bg-[#1F281E] text-[#E7EBD4] min-h-[calc(100vh-5rem)] flex items-center overflow-hidden py-12 px-6"
      >
        {/* Layered concentric background vector circles */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <circle
              cx="40%"
              cy="50%"
              r="25%"
              fill="none"
              stroke="#7B8E77"
              strokeWidth="1"
            />
            <circle
              cx="55%"
              cy="50%"
              r="30%"
              fill="none"
              stroke="#FFEBC4"
              strokeWidth="0.75"
            />
            <circle
              cx="30%"
              cy="40%"
              r="18%"
              fill="none"
              stroke="#E38F3D"
              strokeWidth="0.5"
            />
            <circle
              cx="75%"
              cy="60%"
              r="22%"
              fill="none"
              stroke="#7B8E77"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text Block */}
          <div className="lg:col-span-6 space-y-6 lg:pr-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-[0.2em] text-[#7B8E77] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#E38F3D]" />
              Beauty Salon
            </div>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-wide leading-none text-white">
              OKINAWA
            </h1>
            <p className="text-sm md:text-base text-[#E7EBD4]/70 max-w-md font-light leading-relaxed">
              Uncompromising professional care designed for your skin, hair, and body. Experience visible lasting results in a sanctuary of Japanese-inspired tranquility and expertise.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => triggerBooking()}
                className="bg-[#E38F3D] hover:bg-[#d07e32] text-[#1F281E] font-bold text-sm tracking-wider px-8 py-4 rounded-lg transition-all duration-300 shadow-lg shadow-[#E38F3D]/10 hover:shadow-[#E38F3D]/20"
              >
                Schedule Appointment
              </button>
              <button
                onClick={() => scrollToSection("prices")}
                className="border border-[#7B8E77]/40 hover:border-[#E7EBD4] hover:bg-white/5 px-8 py-4 rounded-lg text-sm font-semibold tracking-wider transition-all"
              >
                View Treatments
              </button>
            </div>
          </div>

          {/* Right Imagery and Side Details */}
          <div className="lg:col-span-6 relative flex flex-col justify-between h-full">
            {/* The Model Photo Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#7B8E77]/10 aspect-[3/2] w-full">
              <img
                src={IMAGES.heroModel}
                alt="Beautiful Asian model with leaf in her hair"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-[1.02] transition-transform duration-[2s]"
              />
              {/* Subtle inner shadow overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Bottom Slogan matching the design screenshot */}
            <div className="mt-8 self-end text-right">
              <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-[#FFEBC4] font-light max-w-sm ml-auto leading-tight">
                “Professional treatments & visible results”
              </p>
              <span className="text-xs font-mono tracking-widest text-[#7B8E77] uppercase block mt-2">
                okinawa aesthetic philosophy
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BRAND STORY SECTION */}
      <section
        id="about"
        className="py-24 bg-gradient-to-b from-[#1F281E] to-[#121911] text-[#E7EBD4] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header Title */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl tracking-[0.2em] text-[#FFEBC4] font-medium uppercase leading-tight">
              BRAND OKINAWA STORY
            </h2>
            <div className="h-[1px] w-24 bg-[#E38F3D]/40 mx-auto mt-4" />
          </div>

          {/* Content columns + middle circle graphics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column Text */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-lg md:text-xl font-light text-[#E7EBD4]/95 leading-relaxed border-l-2 border-[#E38F3D] pl-6 py-2">
                Okinawa was created to elevate professional skincare through expertise, innovation, and uncompromising quality.
              </p>
            </div>

            {/* Center Circle Graphics Column (Eye & Plant Cells) */}
            <div className="lg:col-span-4 flex flex-col items-center gap-6 py-6">
              {/* Circular Eye closeup */}
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-[#FFEBC4]/30 shadow-xl group cursor-pointer">
                <img
                  src={IMAGES.eye}
                  alt="High definition green/hazel eye close up"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#1F281E]/20 group-hover:bg-transparent transition-all duration-300" />
              </div>

              {/* Circular cellular structure */}
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-[#7B8E77]/30 shadow-xl group cursor-pointer">
                <img
                  src={IMAGES.cellular}
                  alt="Luminous microscopic green botanical cells"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#1F281E]/20 group-hover:bg-transparent transition-all duration-300" />
              </div>
            </div>

            {/* Right Column Text */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-lg md:text-xl font-light text-[#E7EBD4]/95 leading-relaxed border-r-2 border-[#7B8E77] pr-6 py-2 text-left lg:text-right">
                We unite leading cosmeceutical brands, advanced techniques, and top-tier specialists to deliver treatments that provide visible, lasting results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES SECTION */}
      <section className="py-24 bg-[#F4FBF4] text-[#1F281E]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header Title */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-wide">
              Our services
            </h2>
            <p className="text-[#7B8E77] text-sm tracking-[0.15em] uppercase mt-2">
              Holistic rituals & clinical precision
            </p>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((serv, index) => (
              <motion.div
                key={serv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col items-center"
              >
                {/* Image Container with rounded corners matching mockup */}
                <div className="relative w-full aspect-square overflow-hidden rounded-[2.5rem] shadow-md border border-black/5 bg-neutral-100 cursor-pointer mb-6">
                  <img
                    src={serv.image}
                    alt={serv.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform group-hover:scale-[1.04] transition-all duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-all duration-300" />

                  {/* Gentle Sparkle button on hover */}
                  <div
                    onClick={() => triggerBooking(serv.title)}
                    className="absolute bottom-6 right-6 p-3 rounded-full bg-white text-[#1F281E] opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg hover:bg-[#FFEBC4]"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>

                {/* Subtitle Label */}
                <h3 className="font-sans text-xl md:text-2xl font-normal text-[#1F281E] group-hover:text-[#E38F3D] transition-colors tracking-wide">
                  {serv.title}
                </h3>
              </motion.div>
            ))}
          </div>

          {/* Centered book now CTA button */}
          <div className="text-center mt-16">
            <button
              onClick={() => triggerBooking()}
              className="bg-[#E38F3D] hover:bg-[#d07e32] text-[#1F281E] font-bold text-sm uppercase tracking-widest px-10 py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-[#E38F3D]/30"
            >
              Book now
            </button>
          </div>
        </div>
      </section>

      {/* 5. PRICES SECTION */}
      <section id="prices" className="py-24 bg-[#F4FBF4] text-[#1F281E] relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Heading */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-7xl font-light tracking-wide">
              Prices
            </h2>
            <div className="h-[1px] w-24 bg-[#7B8E77]/30 mx-auto mt-4" />
          </div>

          {/* Cards Flex Container / Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PRICES.map((categoryObj, index) => (
              <motion.div
                key={categoryObj.category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative overflow-hidden rounded-3xl shadow-xl min-h-[500px] flex flex-col border border-[#7B8E77]/10"
              >
                {/* Moss Cover Background for Card */}
                <div className="absolute inset-0 pointer-events-none">
                  <img
                    src={IMAGES.moss}
                    alt="Lush green moss background"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90 scale-105"
                  />
                  {/* Heavy dark tint to make reading perfectly eye-safe & high-contrast */}
                  <div className="absolute inset-0 bg-[#1F281E]/85 backdrop-blur-[2px]" />
                </div>

                {/* Content Inside Card */}
                <div className="relative z-10 p-8 flex-1 flex flex-col text-[#E7EBD4]">
                  {/* Header Capsule */}
                  <div className="self-center mb-8">
                    <span className="inline-block px-6 py-2.5 rounded-full border border-[#E7EBD4]/30 backdrop-blur-md bg-white/5 font-serif text-lg tracking-wide text-white">
                      {categoryObj.category}
                    </span>
                  </div>

                  {/* Rows Header */}
                  <div className="grid grid-cols-12 gap-2 text-xs font-mono uppercase tracking-widest text-[#7B8E77] border-b border-[#7B8E77]/20 pb-3 mb-4">
                    <span className="col-span-6">Type</span>
                    <span className="col-span-3 text-center">Time</span>
                    <span className="col-span-3 text-right">Price</span>
                  </div>

                  {/* Table Rows */}
                  <div className="space-y-4 flex-1">
                    {categoryObj.items.map((item) => (
                      <div
                        key={item.name}
                        className="grid grid-cols-12 gap-2 text-sm border-b border-[#7B8E77]/5 pb-3 items-center group/row hover:bg-white/5 p-1 rounded transition-colors"
                      >
                        <span className="col-span-6 font-medium text-white group-hover/row:text-[#E38F3D] transition-colors">
                          {item.name}
                        </span>
                        <span className="col-span-3 text-center text-[#E7EBD4]/60 font-mono text-xs">
                          {item.duration}
                        </span>
                        <span className="col-span-3 text-right text-[#FFEBC4] font-semibold font-serif">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Quick select booking inside card */}
                  <div className="mt-8 pt-4">
                    <button
                      onClick={() => triggerBooking(categoryObj.category)}
                      className="w-full py-3.5 rounded-xl border border-[#FFEBC4]/20 hover:border-[#E38F3D] hover:bg-[#E38F3D] hover:text-black transition-all duration-300 text-xs font-semibold uppercase tracking-widest text-[#FFEBC4]"
                    >
                      Book {categoryObj.category}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3D moss-shelf visual floor divider exactly matching the screenshot */}
        <div className="w-full h-24 mt-16 relative overflow-hidden">
          <img
            src={IMAGES.moss}
            alt="Lush moss shelf"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-75 scale-y-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F4FBF4] via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      {/* 6. GALLERY OF WORKS SECTION */}
      <section className="py-24 bg-[#F4FBF4] text-[#1F281E]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-wide">
              Gallery of Works
            </h2>
            <p className="text-[#7B8E77] text-sm tracking-[0.15em] uppercase mt-2">
              Our signature styles & transformations
            </p>
          </div>

          {/* Photo Grid of Hairstyles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GALLERY.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setActiveImageIndex(index)}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md border border-black/5 bg-neutral-100 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-[1.04] transition-all duration-700 ease-out"
                />
                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-[#1F281E]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="self-end p-2 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20">
                    <Maximize2 className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#FFEBC4] tracking-widest uppercase">
                      Signature Styling
                    </span>
                    <h4 className="font-serif text-2xl text-white mt-1">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LIGHTBOX CONTROLS */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
            {/* Close button */}
            <button
              onClick={() => setActiveImageIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 transition z-50"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation Left */}
            <button
              onClick={() =>
                setActiveImageIndex((prev) =>
                  prev !== null
                    ? (prev - 1 + GALLERY.length) % GALLERY.length
                    : null
                )
              }
              className="absolute left-6 p-4 text-white hover:text-[#E38F3D] text-3xl font-light transition select-none z-10"
            >
              ❮
            </button>

            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl max-h-[80vh] overflow-hidden rounded-xl relative"
            >
              <img
                src={GALLERY[activeImageIndex].image}
                alt={GALLERY[activeImageIndex].title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                <span className="text-xs font-mono text-[#E38F3D] tracking-widest uppercase">
                  Okinawa Salon Portfolio
                </span>
                <p className="font-serif text-2xl mt-1">
                  {GALLERY[activeImageIndex].title}
                </p>
              </div>
            </motion.div>

            {/* Navigation Right */}
            <button
              onClick={() =>
                setActiveImageIndex((prev) =>
                  prev !== null ? (prev + 1) % GALLERY.length : null
                )
              }
              className="absolute right-6 p-4 text-white hover:text-[#E38F3D] text-3xl font-light transition select-none z-10"
            >
              ❯
            </button>
          </div>
        )}
      </AnimatePresence>

      {/* 8. TESTIMONIALS SECTION */}
      <section className="py-24 bg-[#1F281E] text-[#E7EBD4] relative overflow-hidden">
        {/* Absolute mossy backdrop matching mockup card background */}
        <div className="absolute right-0 bottom-0 pointer-events-none opacity-20 w-1/2 h-1/2">
          <img
            src={IMAGES.moss}
            alt="Moss corner backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter hue-rotate-15 saturate-150 rounded-tl-full"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-white">
              They Visited. They Loved. They Returned.
            </h2>
            <div className="h-[1px] w-24 bg-[#E38F3D]/40 mx-auto mt-4" />
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((test, index) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-8 rounded-2xl border border-[#7B8E77]/10 bg-[#1F281E]/60 backdrop-blur-md flex gap-6 items-start hover:border-[#E38F3D]/20 transition-all duration-300"
              >
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#7B8E77]/20 shadow-md">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <p className="text-sm md:text-base text-[#E7EBD4]/90 font-light leading-relaxed italic">
                    "{test.text}"
                  </p>
                  <div>
                    <h4 className="font-sans font-semibold text-white tracking-wider">
                      {test.name}
                    </h4>
                    <span className="text-xs font-mono text-[#7B8E77] uppercase tracking-widest">
                      {test.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT US SECTION */}
      <section className="py-24 bg-[#F4FBF4] text-[#1F281E]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-7xl font-light">
              Contact Us
            </h2>
            <div className="h-[1px] w-24 bg-[#7B8E77]/30 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column Map */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[2rem] overflow-hidden shadow-lg border border-black/5 bg-neutral-100 aspect-[4/3] group cursor-pointer">
                <img
                  src={IMAGES.map}
                  alt="Stylized Bali road map with circular green point indicator"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-[1.01] transition-transform duration-700"
                />
                {/* Absolute overlay elements like Banjar labels for visual fidelity */}
                <div className="absolute left-6 bottom-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-black/5 shadow-md">
                  <span className="text-[10px] font-mono tracking-widest text-[#7B8E77] uppercase block">
                    Location Center
                  </span>
                  <p className="text-xs font-bold text-[#1F281E] mt-0.5">
                    Banjar Tanah Pegat, Bali
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column Details */}
            <div className="lg:col-span-6 space-y-8 pl-0 lg:pl-12">
              <div className="space-y-6">
                {/* Detail 1: Map Pin */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-full bg-[#1F281E] text-white shrink-0 mt-0.5 shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-[#7B8E77] uppercase">
                      Our Location
                    </h4>
                    <p className="text-lg md:text-xl font-sans mt-1 text-[#1F281E] leading-relaxed">
                      Av. Manuel Júlio Carvalho e Costa, 15
                    </p>
                  </div>
                </div>

                {/* Detail 2: Clock */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-full bg-[#1F281E] text-white shrink-0 mt-0.5 shadow-sm">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-[#7B8E77] uppercase">
                      Working Hours
                    </h4>
                    <p className="text-lg md:text-xl font-sans mt-1 text-[#1F281E]">
                      Mon.–Sun.: 09:00–21:00
                    </p>
                  </div>
                </div>

                {/* Detail 3: Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-full bg-[#1F281E] text-white shrink-0 mt-0.5 shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-[#7B8E77] uppercase">
                      Call Reservation
                    </h4>
                    <a
                      href="tel:+351918888028"
                      className="text-lg md:text-xl font-sans mt-1 block text-[#1F281E] hover:text-[#E38F3D] transition-colors font-medium"
                    >
                      +351 918-888-028
                    </a>
                  </div>
                </div>

                {/* Detail 4: Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-full bg-[#1F281E] text-white shrink-0 mt-0.5 shadow-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-[#7B8E77] uppercase">
                      General Inquiry
                    </h4>
                    <a
                      href="mailto:Okinawa.beauty@gmail.com"
                      className="text-lg md:text-xl font-sans mt-1 block text-[#1F281E] hover:text-[#E38F3D] transition-colors"
                    >
                      Okinawa.beauty@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Book instant action */}
              <div className="pt-4">
                <button
                  onClick={() => triggerBooking()}
                  className="w-full sm:w-auto bg-[#1F281E] hover:bg-[#2e3b2c] text-white font-semibold tracking-wider text-sm px-8 py-4 rounded-xl transition shadow-md"
                >
                  Book Session Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-[#1F281E] text-[#E7EBD4] pt-20 pb-10 border-t border-[#7B8E77]/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#7B8E77]/10">
          {/* Logo & Intro */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3 cursor-pointer">
              <svg
                viewBox="0 0 100 100"
                className="w-8 h-8 text-[#FFEBC4]"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
              >
                <path d="M 50 15 C 30 35 30 65 50 85 C 30 75 25 55 30 35 Z" fill="currentColor" fillOpacity="0.1" />
                <path d="M 50 15 C 70 35 70 65 50 85 C 70 75 75 55 70 35 Z" fill="currentColor" fillOpacity="0.1" />
                <path d="M 50 15 Q 52 45 50 85" strokeWidth="4" />
              </svg>
              <span className="font-serif tracking-[0.25em] text-lg font-medium text-white">
                OKINAWA
              </span>
            </div>
            <p className="text-sm text-[#E7EBD4]/75 leading-relaxed max-w-xs font-light">
              Our vision is to provide convenience and help increase your sales business.
            </p>

            {/* Social handles matching mockup white circle style */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white text-[#1F281E] flex items-center justify-center hover:bg-[#FFEBC4] transition"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white text-[#1F281E] flex items-center justify-center hover:bg-[#FFEBC4] transition"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white text-[#1F281E] flex items-center justify-center hover:bg-[#FFEBC4] transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* About Navigation Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-white text-base tracking-wide">
              About
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E7EBD4]/70 font-light">
              <li>
                <a href="#" className="hover:text-white transition">
                  How it works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Featured
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Partnership
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Bussiness Relation
                </a>
              </li>
            </ul>
          </div>

          {/* Community Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-white text-base tracking-wide">
              Community
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E7EBD4]/70 font-light">
              <li>
                <a href="#" className="hover:text-white transition">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Podcast
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Invite a friend
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media List links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans font-bold text-white text-base tracking-wide">
              Socials
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E7EBD4]/70 font-light">
              <li>
                <a href="#" className="hover:text-white transition">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & Terms bar */}
        <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-medium text-[#E7EBD4]/60 gap-4">
          <span>©2026 Okinawa</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition">
              Privacy & Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms & Condition
            </a>
          </div>
        </div>
      </footer>

      {/* Booking Form Dialog Component */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialService={selectedCategory}
      />
    </div>
  );
}
