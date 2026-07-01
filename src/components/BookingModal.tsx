import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, Sparkles, Check } from "lucide-react";
import { PRICES, PriceCategory } from "../data";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function BookingModal({ isOpen, onClose, initialService }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    category: initialService || PRICES[0].category,
    treatment: PRICES[0].items[0].name,
    date: "",
    time: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleCategoryChange = (catName: string) => {
    const foundCategory = PRICES.find((c) => c.category === catName);
    const firstTreatment = foundCategory ? foundCategory.items[0].name : "";
    setFormData((prev) => ({
      ...prev,
      category: catName,
      treatment: firstTreatment,
    }));
  };

  const selectedCategoryData = PRICES.find((c) => c.category === formData.category) || PRICES[0];

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Valid email is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.time) newErrors.time = "Please select a time";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setStep(3);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      category: PRICES[0].category,
      treatment: PRICES[0].items[0].name,
      date: "",
      time: "",
      notes: "",
    });
    setStep(1);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-[#1F281E] border border-[#7B8E77]/20 text-[#E7EBD4] shadow-2xl z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#7B8E77]/10 p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#E38F3D]" />
                <h3 className="font-serif text-2xl tracking-wide text-white">Book Appointment</h3>
              </div>
              <button
                onClick={handleReset}
                className="rounded-full p-1 text-[#E7EBD4]/60 hover:bg-[#7B8E77]/10 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Stepper Progress */}
            {step < 3 && (
              <div className="flex bg-[#1F281E] px-6 py-3 border-b border-[#7B8E77]/5 justify-between text-xs font-medium text-[#7B8E77]">
                <span className={step === 1 ? "text-[#E38F3D]" : "text-[#7B8E77]/60"}>1. Personal Info</span>
                <span className="text-[#7B8E77]/30">➔</span>
                <span className={step === 2 ? "text-[#E38F3D]" : "text-[#7B8E77]/60"}>2. Date & Service</span>
              </div>
            )}

            {/* Content Area */}
            <div className="p-6">
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#7B8E77] mb-1">Your Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-[#7B8E77]/20 bg-black/20 px-4 py-2.5 text-white placeholder-[#7B8E77]/40 outline-none focus:border-[#E38F3D] transition"
                      placeholder="e.g. Eleanor Vance"
                    />
                    {errors.name && <span className="text-red-400 text-xs mt-1 block">{errors.name}</span>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#7B8E77] mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border border-[#7B8E77]/20 bg-black/20 px-4 py-2.5 text-white placeholder-[#7B8E77]/40 outline-none focus:border-[#E38F3D] transition"
                      placeholder="+351 918-888-028"
                    />
                    {errors.phone && <span className="text-red-400 text-xs mt-1 block">{errors.phone}</span>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#7B8E77] mb-1">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border border-[#7B8E77]/20 bg-black/20 px-4 py-2.5 text-white placeholder-[#7B8E77]/40 outline-none focus:border-[#E38F3D] transition"
                      placeholder="name@example.com"
                    />
                    {errors.email && <span className="text-red-400 text-xs mt-1 block">{errors.email}</span>}
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={handleNext}
                      className="w-full rounded-lg bg-[#E38F3D] hover:bg-[#d07e32] py-3 text-center text-black font-semibold text-sm transition"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Category select */}
                  <div>
                    <label className="block text-sm font-medium text-[#7B8E77] mb-1">Select Service</label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full rounded-lg border border-[#7B8E77]/20 bg-[#1F281E] px-4 py-2.5 text-white outline-none focus:border-[#E38F3D] transition"
                    >
                      {PRICES.map((p) => (
                        <option key={p.category} value={p.category}>
                          {p.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Treatment select */}
                  <div>
                    <label className="block text-sm font-medium text-[#7B8E77] mb-1">Select Treatment</label>
                    <select
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                      className="w-full rounded-lg border border-[#7B8E77]/20 bg-[#1F281E] px-4 py-2.5 text-white outline-none focus:border-[#E38F3D] transition"
                    >
                      {selectedCategoryData.items.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name} — {item.duration} ({item.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#7B8E77] mb-1">Date</label>
                      <input
                        type="date"
                        min="2026-07-01"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full rounded-lg border border-[#7B8E77]/20 bg-black/20 px-4 py-2.5 text-white outline-none focus:border-[#E38F3D] transition"
                      />
                      {errors.date && <span className="text-red-400 text-xs mt-1 block">{errors.date}</span>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#7B8E77] mb-1">Time</label>
                      <input
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full rounded-lg border border-[#7B8E77]/20 bg-black/20 px-4 py-2.5 text-white outline-none focus:border-[#E38F3D] transition"
                      />
                      {errors.time && <span className="text-red-400 text-xs mt-1 block">{errors.time}</span>}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-sm font-medium text-[#7B8E77] mb-1">Special Wishes (Optional)</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={2}
                      className="w-full rounded-lg border border-[#7B8E77]/20 bg-black/20 px-4 py-2 text-white placeholder-[#7B8E77]/40 outline-none focus:border-[#E38F3D] transition resize-none"
                      placeholder="Any allergies, preferences, or requests..."
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 rounded-lg border border-[#7B8E77]/20 hover:bg-[#7B8E77]/10 py-3 text-center text-sm font-medium transition"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 rounded-lg bg-[#E38F3D] hover:bg-[#d07e32] py-3 text-center text-black font-semibold text-sm transition shadow-md shadow-[#E38F3D]/10"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E7EBD4]/10 text-[#E38F3D]">
                    <Check className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl text-white tracking-wide">Appointment Confirmed!</h4>
                    <p className="text-sm text-[#E7EBD4]/80 leading-relaxed px-4">
                      Thank you, <span className="font-semibold text-white">{formData.name}</span>! Your session for{" "}
                      <span className="text-[#E38F3D] font-medium">{formData.treatment}</span> is booked on{" "}
                      <span className="font-medium text-white">{formData.date}</span> at{" "}
                      <span className="font-medium text-white">{formData.time}</span>.
                    </p>
                    <p className="text-xs text-[#7B8E77] pt-2">
                      A calendar invite and confirmation details have been sent to {formData.email}.
                    </p>
                  </div>
                  <div className="pt-6">
                    <button
                      onClick={handleReset}
                      className="rounded-lg bg-white/10 hover:bg-white/15 border border-[#7B8E77]/20 px-6 py-2.5 text-sm font-medium text-white transition"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
