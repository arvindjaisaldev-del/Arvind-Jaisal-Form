import React, { useEffect, useState, useRef } from "react";

interface ContactFormProps {
  selectedPackage: string;
  setSelectedPackage: (pkg: string) => void;
}

const EMAILJS_CONFIG = {
  PUBLIC_KEY: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string) || "gmoTcDWuk1WWjhlC-",
  SERVICE_ID: (import.meta.env.VITE_EMAILJS_SERVICE_ID as string) || "service_oms9w9w",
  TEMPLATE_ID: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string) || "template_5gfwkcn",
};

interface DynamicFieldConfig {
  id: string;
  name: string;
  label: string;
  type: "text" | "number" | "url" | "select";
  placeholder?: string;
  options?: string[];
}

const DYNAMIC_FIELDS: Record<string, { title: string; fields: DynamicFieldConfig[] }> = {
  hotel: {
    title: "🏨 Hotel Website Details",
    fields: [
      { id: "hotelRooms", name: "hotelRooms", label: "Number of Rooms", type: "number", placeholder: "e.g. 25" },
      {
        id: "bookingRequired",
        name: "bookingRequired",
        label: "Booking System Required?",
        type: "select",
        options: ["Yes - Online Booking Form", "No - Just Inquiry Form", "WhatsApp Booking"],
      },
      { id: "amenities", name: "amenities", label: "Key Amenities to Highlight", type: "text", placeholder: "e.g. Pool, Spa, Restaurant" },
      {
        id: "targetGuests",
        name: "targetGuests",
        label: "Target Guest Type",
        type: "select",
        options: ["Business Travelers", "Leisure/Family", "Both", "Pilgrims/Tourists"],
      },
    ],
  },
  restaurant: {
    title: "🍽️ Restaurant Website Details",
    fields: [
      {
        id: "menuAvailable",
        name: "menuAvailable",
        label: "Menu Available?",
        type: "select",
        options: ["Yes - I will provide the menu", "Partial - Need help creating", "No - Design menu from scratch"],
      },
      {
        id: "tableBooking",
        name: "tableBooking",
        label: "Table Booking Required?",
        type: "select",
        options: ["Yes - Online Booking Form", "Yes - WhatsApp Booking", "No - Walk-in Only"],
      },
      { id: "cuisineType", name: "cuisineType", label: "Cuisine Type", type: "text", placeholder: "e.g. North Indian, Continental" },
      {
        id: "deliveryService",
        name: "deliveryService",
        label: "Home Delivery Service?",
        type: "select",
        options: ["Yes", "No", "Planning Soon"],
      },
    ],
  },
  portfolio: {
    title: "🎨 Portfolio Website Details",
    fields: [
      { id: "skills", name: "skills", label: "Your Key Skills", type: "text", placeholder: "e.g. Graphic Design, Photography" },
      { id: "resumeLink", name: "resumeLink", label: "Resume / CV Link", type: "url", placeholder: "https://drive.google.com/..." },
      {
        id: "portfolioType",
        name: "portfolioType",
        label: "Type of Work to Showcase",
        type: "select",
        options: ["Design / Creative", "Photography / Videography", "Writing / Content", "Development", "Other"],
      },
      { id: "projectCount", name: "projectCount", label: "Number of Projects to Show", type: "number", placeholder: "e.g. 10" },
    ],
  },
  business: {
    title: "🏢 Business Website Details",
    fields: [
      { id: "businessServices", name: "businessServices", label: "Services/Products Offered", type: "text", placeholder: "e.g. Plumbing, Electrical, AC Repair" },
      { id: "businessInfo", name: "businessInfo", label: "Unique Selling Points", type: "text", placeholder: "What makes your business special?" },
      { id: "targetAudience", name: "targetAudience", label: "Target Audience", type: "text", placeholder: "e.g. Homeowners, SMEs, Students" },
      {
        id: "existingSite",
        name: "existingSite",
        label: "Do You Have an Existing Website?",
        type: "select",
        options: ["No - First Website", "Yes - Need Redesign", "Yes - Need Update"],
      },
    ],
  },
  gym: {
    title: "💪 Gym Website Details",
    fields: [
      {
        id: "gymCapacity",
        name: "gymCapacity",
        label: "Gym Capacity / Size",
        type: "select",
        options: ["Small (< 1000 sq ft)", "Medium (1000–3000 sq ft)", "Large (3000+ sq ft)"],
      },
      { id: "membershipPlans", name: "membershipPlans", label: "Number of Membership Plans", type: "number", placeholder: "e.g. 3" },
      { id: "trainerProfiles", name: "trainerProfiles", label: "Show Trainer Profiles?", type: "select", options: ["Yes", "No"] },
      { id: "classSchedule", name: "classSchedule", label: "Class Schedule Required?", type: "select", options: ["Yes", "No", "Not Sure"] },
    ],
  },
  coaching: {
    title: "🎓 Coaching Website Details",
    fields: [
      { id: "coachingType", name: "coachingType", label: "Type of Coaching", type: "text", placeholder: "e.g. Life Coaching, IIT-JEE, UPSC" },
      { id: "courseCount", name: "courseCount", label: "Number of Courses/Programs", type: "number", placeholder: "e.g. 5" },
      {
        id: "onlineOffline",
        name: "onlineOffline",
        label: "Mode of Teaching",
        type: "select",
        options: ["Online Only", "Offline Only", "Both Online & Offline"],
      },
      {
        id: "sessionBooking",
        name: "sessionBooking",
        label: "Session Booking Required?",
        type: "select",
        options: ["Yes", "No", "WhatsApp Booking"],
      },
    ],
  },
  salon: {
    title: "✂️ Salon Website Details",
    fields: [
      {
        id: "salonType",
        name: "salonType",
        label: "Salon Type",
        type: "select",
        options: ["Unisex Salon", "Ladies Salon / Beauty Parlour", "Gents Salon / Barbershop", "Spa & Wellness"],
      },
      {
        id: "appointmentRequired",
        name: "appointmentRequired",
        label: "Appointment Booking Required?",
        type: "select",
        options: ["Yes - Online Form", "Yes - WhatsApp", "No - Walk-in Only"],
      },
      { id: "serviceCount", name: "serviceCount", label: "Number of Services to List", type: "number", placeholder: "e.g. 15" },
      { id: "galleryImages", name: "galleryImages", label: "Before/After Gallery?", type: "select", options: ["Yes", "No", "Maybe Later"] },
    ],
  },
  other: {
    title: "⚡ Custom Website Details",
    fields: [
      { id: "industryType", name: "industryType", label: "Your Industry / Niche", type: "text", placeholder: "e.g. Real Estate, NGO, Education" },
      { id: "mainFeatures", name: "mainFeatures", label: "Key Features Needed", type: "text", placeholder: "e.g. Login System, Maps, Gallery" },
      {
        id: "existingBranding",
        name: "existingBranding",
        label: "Do You Have Brand Assets?",
        type: "select",
        options: ["Yes - Logo, Colors, Fonts", "Partial - Logo Only", "No - Need Full Branding"],
      },
      { id: "urgencyLevel", name: "urgencyLevel", label: "Project Urgency", type: "select", options: ["Urgent (< 1 Week)", "Normal (1-3 Weeks)", "Flexible"] },
    ],
  },
};

interface AddonConfig {
  id: string;
  name: string;
  price: number;
  label: string;
}

const ADDONS: AddonConfig[] = [
  { id: "domain", name: "Domain Name (.com / .in)", price: 999, label: "Domain Registration" },
  { id: "hosting", name: "Premium High-Speed SSD Hosting", price: 1999, label: "SSD Hosting" },
  { id: "gateway", name: "Payment Gateway Integration", price: 1499, label: "Payment Gateway" },
  { id: "speed", name: "Speed & Performance Optimization", price: 999, label: "Performance Tuning" },
  { id: "maintenance", name: "1-Year Maintenance & Priority Support", price: 2999, label: "1-Year Support" },
];

export default function ContactForm({ selectedPackage, setSelectedPackage }: ContactFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [formData, setFormData] = useState<Record<string, string>>({
    _honey: "",
    package: "",
    websiteType: "",
    fullName: "",
    businessName: "",
    mobile: "",
    whatsapp: "",
    email: "",
    city: "",
    description: "",
    driveLink: "",
    timeline: "",
    referenceUrl: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({ ...prev, package: selectedPackage }));
      setErrors((prev) => ({ ...prev, package: "" }));
    }
  }, [selectedPackage]);

  const validateField = (name: string, value: string): boolean => {
    let msg = "";
    const requiredFields = ["package", "websiteType", "fullName", "mobile", "whatsapp", "email", "city", "description"];
    
    if (requiredFields.includes(name) && !value.trim()) {
      msg = "This field is required.";
    } else if (name === "email" && value.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        msg = "Please enter a valid email address.";
      }
    } else if ((name === "mobile" || name === "whatsapp") && value.trim()) {
      if (!/^[0-9+\-\s]{10,15}$/.test(value.trim())) {
        msg = "Please enter a valid phone number.";
      }
    }

    setErrors((prev) => ({ ...prev, [name]: msg }));
    return !msg;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleWebsiteTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    
    setFormData((prev) => {
      const cleanData: Record<string, string> = { ...prev, websiteType: value };
      Object.keys(DYNAMIC_FIELDS).forEach((type) => {
        DYNAMIC_FIELDS[type].fields.forEach((f) => {
          delete cleanData[f.name];
        });
      });
      return cleanData;
    });

    validateField("websiteType", value);
  };

  const handleDynamicFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const getBasePrice = (): number => {
    const basePrices: Record<string, number> = {
      starter: 1999,
      business: 4999,
      premium: 9999,
    };
    return basePrices[formData.package] || 0;
  };

  const calculateTotal = (): number => {
    const base = getBasePrice();
    const addonsTotal = ADDONS.filter((addon) => selectedAddons.includes(addon.id)).reduce(
      (sum, addon) => sum + addon.price,
      0
    );
    return base + addonsTotal;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      const isPkgValid = validateField("package", formData.package);
      const isTypeValid = validateField("websiteType", formData.websiteType);
      if (isPkgValid && isTypeValid) {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      const fields = ["fullName", "mobile", "whatsapp", "email", "city", "description"];
      let stepValid = true;
      fields.forEach((name) => {
        if (!validateField(name, formData[name] || "")) {
          stepValid = false;
        }
      });
      if (stepValid) {
        setCurrentStep(3);
      }
    }
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData._honey) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    const now = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const planLabels: Record<string, string> = {
      starter: "Starter — ₹1,999",
      business: "Business — ₹4,999",
      premium: "Premium — ₹9,999",
    };

    const baseKeys = [
      "_honey",
      "package",
      "websiteType",
      "fullName",
      "businessName",
      "mobile",
      "whatsapp",
      "email",
      "city",
      "description",
      "driveLink",
      "timeline",
      "referenceUrl",
    ];

    // Collect chosen addons list
    const chosenAddonsList = ADDONS.filter((addon) => selectedAddons.includes(addon.id))
      .map((addon) => addon.label)
      .join(", ");

    const extraDetails = Object.keys(formData)
      .filter((k) => !baseKeys.includes(k) && formData[k])
      .map((k) => `${k}: ${formData[k]}`)
      .join("\n") || "None";

    const fullPackageName = planLabels[formData.package] || formData.package || "Not selected";
    const selectedPackageWithAddons = chosenAddonsList 
      ? `${fullPackageName} (Addons: ${chosenAddonsList})`
      : fullPackageName;

    const emailData = {
      from_name: formData.fullName || "Not provided",
      business_name: formData.businessName || "Not provided",
      email: formData.email || "Not provided",
      mobile: formData.mobile || "Not provided",
      whatsapp: formData.whatsapp || "Not provided",
      city: formData.city || "Not provided",
      selected_package: selectedPackageWithAddons,
      website_type: formData.websiteType || "Not selected",
      project_description: formData.description || "Not provided",
      drive_link: formData.driveLink || "Not provided",
      timeline: formData.timeline || "Not specified",
      reference_url: formData.referenceUrl || "Not provided",
      submission_time: now,
      to_email: "arvindjaisal.dev@gmail.com",
      reply_to: formData.email || "arvindjaisal.dev@gmail.com",
      extra_details: `Calculated Total Price: ₹${calculateTotal().toLocaleString("en-IN")}\n\nDynamic Fields:\n${extraDetails}`,
      whatsapp_link: "https://wa.me/" + (formData.whatsapp || "").replace(/\D/g, ""),
    };

    try {
      const emailjs = (window as any).emailjs;
      if (!emailjs) {
        throw new Error("EmailJS client not initialized on window");
      }

      const res = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        emailData,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      if (res.status === 200) {
        setSubmitStatus("success");
        setFormData({
          _honey: "",
          package: "",
          websiteType: "",
          fullName: "",
          businessName: "",
          mobile: "",
          whatsapp: "",
          email: "",
          city: "",
          description: "",
          driveLink: "",
          timeline: "",
          referenceUrl: "",
        });
        setSelectedPackage("");
        setSelectedAddons([]);
        setCurrentStep(1);

        setTimeout(() => {
          successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);

        setTimeout(() => {
          setSubmitStatus("idle");
        }, 8000);

        setTimeout(() => {
          const waMsg = encodeURIComponent(
            `Hi Arvind! I just submitted a project request.\n\nName: ${emailData.from_name}\nPackage: ${emailData.selected_package}\nEst. Cost: ₹${calculateTotal().toLocaleString("en-IN")}\nType: ${emailData.website_type}\nPhone: ${emailData.mobile}`
          );
          window.open(`https://wa.me/918573074117?text=${waMsg}`, "_blank");
        }, 2000);
      }
    } catch (err) {
      console.error("EmailJS Error:", err);
      setSubmitStatus("error");
      setTimeout(() => {
        errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 10000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeDynConfig = DYNAMIC_FIELDS[formData.websiteType];

  return (
    <section id="contact" className="section form-section" aria-labelledby="form-title">
      <style>{`
        /* Multi-step Form Progress Bar Styling */
        .form-progress-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 3rem;
          position: relative;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }
        .progress-step-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          gap: 0.5rem;
        }
        .step-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--dark-navy-4);
          border: 2px solid var(--glass-border);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.95rem;
          transition: var(--transition-normal);
        }
        .progress-step-item.active .step-circle {
          background: var(--gold-gradient);
          color: var(--dark-navy);
          border-color: transparent;
          box-shadow: 0 0 16px rgba(212, 168, 67, 0.4);
        }
        .step-label-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: var(--transition-normal);
        }
        .progress-step-item.active .step-label-text {
          color: var(--gold);
        }
        .progress-line {
          flex-grow: 1;
          height: 2px;
          background: var(--glass-border);
          margin: 0 -1.5rem;
          transform: translateY(-16px);
          z-index: 1;
          transition: var(--transition-normal);
        }
        .progress-line.active {
          background: var(--gold);
          box-shadow: 0 0 8px var(--gold);
        }
        .form-navigation-actions {
          display: flex;
          justify-content: space-between;
          gap: 1.5rem;
          margin-top: 1.5rem;
        }
        .form-navigation-actions button {
          flex: 1;
        }
        
        /* Interactive Cost Calculator styles */
        .price-calculator-card {
          background: var(--dark-navy-4);
          border: 1px solid var(--glass-border-gold);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          margin-top: 1.5rem;
        }
        .price-calc-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .addon-checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }
        .addon-checkbox-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          font-size: 0.88rem;
          color: var(--text-secondary);
        }
        .addon-checkbox-label input {
          margin-right: 0.5rem;
          accent-color: var(--gold);
        }
        .addon-price-label {
          font-weight: 600;
          color: var(--gold);
        }
        .total-calc-display {
          border-top: 1px solid var(--glass-border);
          padding-top: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .total-calc-display span:first-child {
          font-weight: 700;
          color: var(--text-primary);
        }
        .total-calc-display .total-price-value {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 900;
          color: var(--gold);
        }
        
        @media (max-width: 480px) {
          .step-label-text {
            font-size: 0.65rem;
          }
          .addon-checkbox-label {
            font-size: 0.8rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="section-tag animate-fade-up">Start Your Project</span>
          <h2 className="section-title animate-fade-up" id="form-title">
            Request Your <span className="gold-text">Free Consultation</span>
          </h2>
          <p className="section-subtitle animate-fade-up">
            Fill in the form below and we'll get back to you within 2 hours with a custom quote.
          </p>
        </div>

        <div className="form-wrapper animate-fade-up">
          {/* Progress Tracker */}
          <div className="form-progress-bar">
            <div className={`progress-step-item active`}>
              <div className="step-circle">1</div>
              <span className="step-label-text">Plan &amp; Type</span>
            </div>
            <div className={`progress-line ${currentStep >= 2 ? "active" : ""}`} />
            
            <div className={`progress-step-item ${currentStep >= 2 ? "active" : ""}`}>
              <div className="step-circle">2</div>
              <span className="step-label-text">Info</span>
            </div>
            <div className={`progress-line ${currentStep >= 3 ? "active" : ""}`} />
            
            <div className={`progress-step-item ${currentStep >= 3 ? "active" : ""}`}>
              <div className="step-circle">3</div>
              <span className="step-label-text">Assets</span>
            </div>
          </div>

          <form id="projectForm" className="project-form" noValidate onSubmit={handleSubmit} ref={formRef} aria-label="Project request form">
            {/* Honeypot */}
            <div className="hp-field" aria-hidden="true">
              <input
                type="text"
                name="_honey"
                value={formData._honey}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* STEP 1: Package & Website Type */}
            {currentStep === 1 && (
              <div className="form-step-content">
                <div className="form-section-title">
                  <div className="form-step-badge">Step 1</div>
                  <h3>Select Your Package &amp; Website Type</h3>
                </div>

                <div className="form-row" style={{ marginTop: "1rem" }}>
                  <div className="form-group">
                    <label htmlFor="package" className="form-label">
                      <i className="fas fa-tags" aria-hidden="true" /> Choose Package <span className="required">*</span>
                    </label>
                    <select
                      id="package"
                      name="package"
                      value={formData.package}
                      onChange={handleChange}
                      className={`form-control ${errors.package ? "error" : ""}`}
                      required
                      aria-required="true"
                    >
                      <option value="" disabled>— Select a Package —</option>
                      <option value="starter">🌱 Starter — ₹1,999</option>
                      <option value="business">💼 Business — ₹4,999</option>
                      <option value="premium">👑 Premium — ₹9,999</option>
                    </select>
                    <span className="form-error" role="alert" aria-live="polite">
                      {errors.package}
                    </span>
                  </div>

                  <div className="form-group">
                    <label htmlFor="websiteType" className="form-label">
                      <i className="fas fa-globe" aria-hidden="true" /> Website Type <span className="required">*</span>
                    </label>
                    <select
                      id="websiteType"
                      name="websiteType"
                      value={formData.websiteType}
                      onChange={handleWebsiteTypeChange}
                      className={`form-control ${errors.websiteType ? "error" : ""}`}
                      required
                      aria-required="true"
                    >
                      <option value="" disabled>— Select Website Type —</option>
                      <option value="portfolio">🎨 Portfolio</option>
                      <option value="business">🏢 Business</option>
                      <option value="gym">💪 Gym</option>
                      <option value="restaurant">🍽️ Restaurant</option>
                      <option value="coaching">🎓 Coaching</option>
                      <option value="hotel">🏨 Hotel</option>
                      <option value="salon">✂️ Salon</option>
                      <option value="other">⚡ Other (Custom)</option>
                    </select>
                    <span className="form-error" role="alert" aria-live="polite">
                      {errors.websiteType}
                    </span>
                  </div>
                </div>

                {/* Dynamic Fields */}
                {activeDynConfig && (
                  <div className="dynamic-fields-container" aria-live="polite" style={{ marginTop: "1rem" }}>
                    <div className="dynamic-fields-title">
                      <i className="fas fa-sliders-h" aria-hidden="true" /> {activeDynConfig.title}
                    </div>
                    <div className="dynamic-fields-inner">
                      {activeDynConfig.fields.map((f) => (
                        <div className="form-group" key={f.id}>
                          <label htmlFor={f.id} className="form-label">
                            <i className="fas fa-angle-right" aria-hidden="true" /> {f.label}
                          </label>
                          {f.type === "select" ? (
                            <select
                              id={f.id}
                              name={f.name}
                              value={formData[f.name] || ""}
                              onChange={handleDynamicFieldChange}
                              className="form-control"
                            >
                              <option value="" disabled>— Select —</option>
                              {f.options?.map((opt, optIdx) => (
                                <option value={opt} key={optIdx}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={f.type}
                              id={f.id}
                              name={f.name}
                              value={formData[f.name] || ""}
                              onChange={handleDynamicFieldChange}
                              className="form-control"
                              placeholder={f.placeholder || ""}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price Estimator Calculator */}
                {formData.package && (
                  <div className="price-calculator-card animate-fade-up">
                    <div className="price-calc-title">
                      <i className="fas fa-calculator" aria-hidden="true" /> Live Project Cost Estimator
                    </div>
                    <div className="addon-checkbox-group">
                      {ADDONS.map((addon) => (
                        <label className="addon-checkbox-label" key={addon.id}>
                          <div>
                            <input
                              type="checkbox"
                              checked={selectedAddons.includes(addon.id)}
                              onChange={() => handleAddonToggle(addon.id)}
                            />
                            {addon.name}
                          </div>
                          <span className="addon-price-label">+ ₹{addon.price.toLocaleString("en-IN")}</span>
                        </label>
                      ))}
                    </div>
                    <div className="total-calc-display">
                      <span>Estimated Total Price:</span>
                      <span className="total-price-value">₹{calculateTotal().toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                )}

                <div className="form-navigation-actions" style={{ marginTop: "2rem" }}>
                  <button type="button" className="btn-gold" onClick={handleNextStep}>
                    Next Step <i className="fas fa-chevron-right" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Personal & Business Info */}
            {currentStep === 2 && (
              <div className="form-step-content">
                <div className="form-section-title">
                  <div className="form-step-badge">Step 2</div>
                  <h3>Your Personal &amp; Business Information</h3>
                </div>

                <div className="form-row" style={{ marginTop: "1rem" }}>
                  <div className="form-group">
                    <label htmlFor="fullName" className="form-label">
                      <i className="fas fa-user" aria-hidden="true" /> Full Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`form-control ${errors.fullName ? "error" : ""}`}
                      placeholder="Your full name"
                      required
                      aria-required="true"
                      autoComplete="name"
                    />
                    <span className="form-error" role="alert" aria-live="polite">
                      {errors.fullName}
                    </span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="businessName" className="form-label">
                      <i className="fas fa-building" aria-hidden="true" /> Business Name
                    </label>
                    <input
                      type="text"
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Your business name"
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="mobile" className="form-label">
                      <i className="fas fa-phone" aria-hidden="true" /> Mobile Number <span className="required">*</span>
                    </label>
                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      className={`form-control ${errors.mobile ? "error" : ""}`}
                      placeholder="+91 98765 43210"
                      required
                      aria-required="true"
                      autoComplete="tel"
                    />
                    <span className="form-error" role="alert" aria-live="polite">
                      {errors.mobile}
                    </span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="whatsapp" className="form-label">
                      <i className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp Number <span className="required">*</span>
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      className={`form-control ${errors.whatsapp ? "error" : ""}`}
                      placeholder="+91 98765 43210"
                      required
                      aria-required="true"
                    />
                    <span className="form-error" role="alert" aria-live="polite">
                      {errors.whatsapp}
                    </span>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      <i className="fas fa-envelope" aria-hidden="true" /> Email Address <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-control ${errors.email ? "error" : ""}`}
                      placeholder="your@email.com"
                      required
                      aria-required="true"
                      autoComplete="email"
                    />
                    <span className="form-error" role="alert" aria-live="polite">
                      {errors.email}
                    </span>
                  </div>
                  <div className="form-group">
                    <label htmlFor="city" className="form-label">
                      <i className="fas fa-map-marker-alt" aria-hidden="true" /> City <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`form-control ${errors.city ? "error" : ""}`}
                      placeholder="Your city"
                      required
                      aria-required="true"
                      autoComplete="address-level2"
                    />
                    <span className="form-error" role="alert" aria-live="polite">
                      {errors.city}
                    </span>
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="description" className="form-label">
                    <i className="fas fa-align-left" aria-hidden="true" /> Project Description <span className="required">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className={`form-control ${errors.description ? "error" : ""}`}
                    rows={5}
                    placeholder="Tell us about your project, goals and any specific requirements..."
                    required
                    aria-required="true"
                  />
                  <span className="form-error" role="alert" aria-live="polite">
                    {errors.description}
                  </span>
                </div>

                <div className="form-navigation-actions" style={{ marginTop: "2rem" }}>
                  <button type="button" className="btn-outline" onClick={handlePrevStep}>
                    <i className="fas fa-chevron-left" aria-hidden="true" /> Back Step
                  </button>
                  <button type="button" className="btn-gold" onClick={handleNextStep}>
                    Next Step <i className="fas fa-chevron-right" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: References & Assets */}
            {currentStep === 3 && (
              <div className="form-step-content">
                <div className="form-section-title">
                  <div className="form-step-badge">Step 3</div>
                  <h3>References &amp; Assets</h3>
                </div>

                <div className="form-row" style={{ marginTop: "1rem" }}>
                  <div className="form-group">
                    <label htmlFor="driveLink" className="form-label">
                      <i className="fab fa-google-drive" aria-hidden="true" /> Google Drive Link
                    </label>
                    <input
                      type="url"
                      id="driveLink"
                      name="driveLink"
                      value={formData.driveLink}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="https://drive.google.com/..."
                    />
                    <small className="form-hint">Share logos, photos or content via Google Drive</small>
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      <i className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp Upload
                    </label>
                    <div className="whatsapp-upload-box">
                      <i className="fab fa-whatsapp" aria-hidden="true" />
                      <p>Send your files directly on WhatsApp</p>
                      <a
                        href="https://wa.me/918573074117?text=Hi%20Arvind!%20I%20want%20to%20share%20my%20project%20files."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold"
                        style={{ marginTop: "0.5rem", fontSize: "0.8rem", padding: "0.4rem 1rem" }}
                      >
                        Send on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="timeline" className="form-label">
                      <i className="fas fa-calendar-alt" aria-hidden="true" /> Desired Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="" disabled>— Select Timeline —</option>
                      <option value="asap">🚀 ASAP (Rush Delivery)</option>
                      <option value="1week">1 Week</option>
                      <option value="2weeks">2 Weeks</option>
                      <option value="1month">1 Month</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="referenceUrl" className="form-label">
                      <i className="fas fa-link" aria-hidden="true" /> Reference Website
                    </label>
                    <input
                      type="url"
                      id="referenceUrl"
                      name="referenceUrl"
                      value={formData.referenceUrl}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="https://example.com (website you like)"
                    />
                  </div>
                </div>

                <div className="form-submit-wrap" style={{ marginTop: "2rem" }}>
                  <p className="form-privacy" style={{ marginBottom: "0.5rem" }}>
                    <i className="fas fa-lock" aria-hidden="true" /> Your information is 100% secure and will never be shared.
                  </p>
                </div>

                <div className="form-navigation-actions">
                  <button type="button" className="btn-outline" onClick={handlePrevStep} disabled={isSubmitting}>
                    <i className="fas fa-chevron-left" aria-hidden="true" /> Back Step
                  </button>
                  <button
                    type="submit"
                    id="submitBtn"
                    className="btn-gold submit-btn"
                    disabled={isSubmitting}
                    style={{ opacity: isSubmitting ? 0.7 : 1 }}
                  >
                    {!isSubmitting ? (
                      <span className="btn-text">
                        <i className="fas fa-paper-plane" aria-hidden="true" /> Submit Project Request
                      </span>
                    ) : (
                      <span className="btn-loading">
                        <i className="fas fa-spinner fa-spin" aria-hidden="true" /> Sending...
                      </span>
                    )}
                  </button>
                </div>
              </div>
            )}

            {submitStatus === "success" && (
              <div id="form-success" className="form-message success" role="alert" aria-live="polite" ref={successRef}>
                <i className="fas fa-check-circle" aria-hidden="true" />
                <div>
                  <strong>Message Sent Successfully! 🎉</strong>
                  <p>Thank you! I'll contact you within 2 hours with a custom quote. Check your WhatsApp too!</p>
                </div>
              </div>
            )}

            {submitStatus === "error" && (
              <div id="form-error" className="form-message error" role="alert" aria-live="polite" ref={errorRef}>
                <i className="fas fa-exclamation-circle" aria-hidden="true" />
                <div>
                  <strong>Oops! Something went wrong.</strong>
                  <p>
                    Please try again or contact directly at{" "}
                    <a href="mailto:arvindjaisal.dev@gmail.com">arvindjaisal.dev@gmail.com</a>
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
