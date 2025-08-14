"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Menu,
  X,
  Star,
  Users,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Award,
  Target,
  Trophy,
  Zap,
  Shield,
  Heart,
  Play,
  ArrowDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TurfFacilityPage() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [currentSponsorSlide, setCurrentSponsorSlide] = useState(0);
  const [sponsorCategory, setSponsorCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    inquiryType: "general",
    venue: "",
    eventDate: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  // Added comprehensive data arrays for all sections
  const venues = [
    {
      id: 1,
      name: "Championship Field",
      image: "/soccer-field-sunset.png",
      capacity: "2,500 spectators",
      size: "120x80 yards",
      location: "Downtown Sports Complex",
      hours: "6 AM - 11 PM",
      price: "$500/hour",
      rating: 4.9,
      availability: "Available",
      features: ["FIFA Standard", "Floodlights", "Scoreboard", "VIP Seating"],
      amenities: ["Parking", "Restrooms", "Concessions", "Medical Room"],
      description:
        "Our premier championship-grade field perfect for tournaments and professional matches.",
    },
    {
      id: 2,
      name: "Training Complex",
      image: "/soccer-training-cones.png",
      capacity: "500 spectators",
      size: "100x60 yards",
      location: "Downtown Sports Complex",
      hours: "6 AM - 11 PM",
      price: "$200/hour",
      rating: 4.8,
      availability: "Available",
      features: ["Training Equipment", "Goal Posts", "Corner Flags", "Benches"],
      amenities: ["Locker Rooms", "Equipment Storage", "Water Stations"],
      description:
        "Professional training facility with all the equipment needed for skill development.",
    },
    {
      id: 3,
      name: "Indoor Arena",
      image: "/indoor-soccer-arena-turf.png",
      capacity: "1,000 spectators",
      size: "80x50 yards",
      price: "$350/hour",
      location: "Downtown Sports Complex",
      hours: "6 AM - 11 PM",
      rating: 4.7,
      availability: "Booked",
      features: [
        "Climate Control",
        "LED Lighting",
        "Sound System",
        "Retractable Seating",
      ],
      amenities: ["Parking", "Cafe", "Pro Shop", "Conference Room"],
      description:
        "Climate-controlled indoor facility perfect for year-round training and events.",
    },
    {
      id: 4,
      name: "Youth Development Center",
      image: "/youth-soccer-training-turf.png",
      capacity: "300 spectators",
      size: "80x50 yards",
      price: "$150/hour",
      rating: 4.9,
      location: "Downtown Sports Complex",
      hours: "6 AM - 11 PM",
      availability: "Available",
      features: [
        "Youth Goals",
        "Training Cones",
        "Agility Equipment",
        "Safety Padding",
      ],
      amenities: ["Parent Seating", "Snack Bar", "First Aid", "Playground"],
      description:
        "Specially designed facility for youth development and junior leagues.",
    },
    {
      id: 5,
      name: "Tournament Field",
      image: "/soccer-match-action.png",
      capacity: "1,500 spectators",
      size: "110x70 yards",
      price: "$400/hour",
      location: "Downtown Sports Complex",
      hours: "6 AM - 11 PM",
      rating: 4.8,
      availability: "Available",
      features: [
        "Tournament Setup",
        "Multiple Goals",
        "Referee Area",
        "Team Benches",
      ],
      amenities: ["Tournament Office", "Media Area", "Catering", "Security"],
      description:
        "Multi-purpose tournament field capable of hosting multiple games simultaneously.",
    },
    {
      id: 6,
      name: "Community Field",
      image: "/placeholder.svg?height=300&width=400&text=Community+Field",
      capacity: "800 spectators",
      size: "100x65 yards",
      location: "Downtown Sports Complex",
      hours: "6 AM - 11 PM",
      price: "$100/hour",
      rating: 4.6,
      availability: "Available",
      features: ["Community Access", "Basic Equipment", "Lighting", "Seating"],
      amenities: ["Public Restrooms", "Parking", "Picnic Area"],
      description:
        "Affordable community field perfect for local leagues and recreational play.",
    },
  ];

  const sponsors = [
    {
      id: 1,
      name: "Nike",
      category: "apparel",
      tier: "platinum",
      logo: "/placeholder.svg?height=80&width=120&text=Nike",
      description: "Premium athletic apparel and footwear",
      partnership: "Official Apparel Partner",
      website: "https://nike.com",
      established: "2020",
    },
    {
      id: 2,
      name: "Adidas",
      category: "apparel",
      tier: "gold",
      logo: "/placeholder.svg?height=80&width=120&text=Adidas",
      description: "Sports equipment and clothing",
      partnership: "Equipment Sponsor",
      website: "https://adidas.com",
      established: "2021",
    },
    {
      id: 3,
      name: "Gatorade",
      category: "nutrition",
      tier: "platinum",
      logo: "/placeholder.svg?height=80&width=120&text=Gatorade",
      description: "Sports drinks and nutrition",
      partnership: "Hydration Partner",
      website: "https://gatorade.com",
      established: "2019",
    },
    {
      id: 4,
      name: "Under Armour",
      category: "apparel",
      tier: "silver",
      logo: "/placeholder.svg?height=80&width=120&text=Under+Armour",
      description: "Performance athletic wear",
      partnership: "Training Gear Sponsor",
      website: "https://underarmour.com",
      established: "2022",
    },
    {
      id: 5,
      name: "Wilson",
      category: "equipment",
      tier: "gold",
      logo: "/placeholder.svg?height=80&width=120&text=Wilson",
      description: "Professional sports equipment",
      partnership: "Official Ball Sponsor",
      website: "https://wilson.com",
      established: "2021",
    },
    {
      id: 6,
      name: "PowerAde",
      category: "nutrition",
      tier: "silver",
      logo: "/placeholder.svg?height=80&width=120&text=PowerAde",
      description: "Sports nutrition and hydration",
      partnership: "Nutrition Partner",
      website: "https://powerade.com",
      established: "2022",
    },
  ];

  const galleryImages = [
    {
      id: 1,
      src: "/soccer-training-cones.png",
      alt: "Soccer training with cones",
      category: "training",
      title: "Professional Training Session",
      description: "Advanced training techniques on premium turf",
    },
    {
      id: 2,
      src: "/indoor-soccer-arena-turf.png",
      alt: "Indoor soccer arena",
      category: "facilities",
      title: "Indoor Arena",
      description: "Climate-controlled indoor facility",
    },
    {
      id: 3,
      src: "/soccer-match-action.png",
      alt: "Soccer match action",
      category: "events",
      title: "Championship Match",
      description: "High-level competitive play",
    },
    {
      id: 4,
      src: "/youth-soccer-training-turf.png",
      alt: "Youth soccer training",
      category: "youth",
      title: "Youth Development",
      description: "Building the next generation of players",
    },
    {
      id: 5,
      src: "/soccer-field-sunset.png",
      alt: "Soccer field at sunset",
      category: "facilities",
      title: "Championship Field",
      description: "Our premier outdoor facility",
    },
    {
      id: 6,
      src: "/placeholder.svg?height=400&width=600&text=Tournament+Action",
      alt: "Tournament action",
      category: "events",
      title: "Regional Tournament",
      description: "Hosting major regional competitions",
    },
    {
      id: 7,
      src: "/placeholder.svg?height=400&width=600&text=Night+Training",
      alt: "Night training session",
      category: "training",
      title: "Evening Training",
      description: "Professional training under lights",
    },
    {
      id: 8,
      src: "/placeholder.svg?height=400&width=600&text=Youth+Match",
      alt: "Youth match",
      category: "youth",
      title: "Youth League Match",
      description: "Competitive youth soccer action",
    },
  ];

  // Added scroll tracking and mobile menu functionality
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      const sections = ["home", "venues", "sponsors", "gallery", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Added sponsor carousel auto-rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSponsorSlide(
        (prev) => (prev + 1) % Math.ceil(sponsors.length / 3)
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [sponsors.length]);

  // Added keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;

      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowLeft") {
        navigateImage("prev");
      } else if (e.key === "ArrowRight") {
        navigateImage("next");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  // Added body scroll lock for lightbox
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightboxOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const openLightbox = (index: number) => {
    const filteredImages =
      galleryFilter === "all"
        ? galleryImages
        : galleryImages.filter((img) => img.category === galleryFilter);
    const actualIndex =
      galleryFilter === "all"
        ? index
        : galleryImages.findIndex((img) => img.id === filteredImages[index].id);
    setCurrentImageIndex(actualIndex);
    setLightboxOpen(true);
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setCurrentImageIndex((prev) =>
        prev === 0 ? galleryImages.length - 1 : prev - 1
      );
    } else {
      setCurrentImageIndex((prev) =>
        prev === galleryImages.length - 1 ? 0 : prev + 1
      );
    }
  };

  // Added form validation and submission logic
  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (
      !/^[+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-()]/g, ""))
    ) {
      errors.phone = "Please enter a valid phone number";
    }
    if (formData.inquiryType === "booking" && !formData.venue) {
      errors.venue = "Please select a venue for booking inquiries";
    }
    if (formData.inquiryType === "booking" && !formData.eventDate) {
      errors.eventDate = "Please select your preferred event date";
    }
    if (!formData.message.trim()) {
      errors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters long";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      if (Math.random() > 0.2) {
        setSubmitStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          inquiryType: "general",
          venue: "",
          eventDate: "",
          message: "",
        });
        setFormErrors({});
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "venues", label: "Venues" },
    { id: "sponsors", label: "Sponsors" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  const filteredSponsors =
    sponsorCategory === "all"
      ? sponsors
      : sponsors.filter((sponsor) => sponsor.category === sponsorCategory);
  const filteredGalleryImages =
    galleryFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === galleryFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Added navigation header with mobile menu */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrollY > 50
            ? "bg-background/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="font-serif text-2xl font-bold text-primary"
              whileHover={{ scale: 1.05 }}
            >
              Elite Turf
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                      layoutId="activeSection"
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background/95 backdrop-blur-md border-t"
            >
              <div className="container mx-auto px-4 py-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Added hero section with parallax effects */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            backgroundImage: `url(/asdf.jpg)`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-white">
              Elite Turf
              <span className="block text-3xl md:text-4xl font-normal text-primary mt-2">
                Premium Sports Facility
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Experience world-class turf facilities designed for champions.
              From youth development to professional tournaments, we provide the
              perfect stage for athletic excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary-glow text-primary-foreground shadow-glow transition-all duration-300 transform hover:scale-105"
                onClick={() => scrollToSection("venues")}
              >
                Explore Venues
              </Button>
              <Button
                // variant="outline"
                size="lg"
                className="bg-white/30 border-white/30 text-white hover:bg-white/80 hover:text-primary backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <button
            onClick={() => scrollToSection("venues")}
            className="flex flex-col items-center text-white/70 hover:text-white transition-colors"
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </button>
        </motion.div>
      </section>

      {/* Added comprehensive venues section */}
      <section id="venues" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Venues
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our diverse range of premium turf facilities, each
              designed for specific needs and events.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {venues.map((venue, index) => (
              <motion.div
                key={venue.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src={venue.image || "/placeholder.svg"}
                      alt={venue.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          venue.availability === "Available"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {venue.availability}
                      </span>
                    </div>
                    <div className="absolute top-4 left-4 flex items-center bg-black/70 text-white px-2 py-1 rounded">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-sm">{venue.rating}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold mb-2">
                      {venue.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {venue.description}
                    </p>

                    <div className="gap-4 mb-4 text-sm space-y-3">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-2 text-primary" />
                        {venue.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-primary" />
                        <span>{venue.hours}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2 text-primary" />
                        <span>{venue.capacity}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium mb-2">Key Features</h4>
                      <div className="flex flex-wrap gap-1">
                        {venue.features.slice(0, 3).map((feature, idx) => (
                          <span
                            key={idx}
                            className="bg-primary/10 text-primary px-2 py-1 rounded text-xs"
                          >
                            {feature}
                          </span>
                        ))}
                        {/* {venue.features.length > 3 && (
                          <span className="text-muted-foreground text-xs px-2 py-1">
                            +{venue.features.length - 3} more
                          </span>
                        )} */}
                      </div>
                    </div>

                    {/* <div className="flex items-center justify-between">
                      <div className="font-semibold text-lg text-primary">
                        {venue.price}
                      </div>
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90"
                        onClick={() => scrollToSection("contact")}
                      >
                        Book Now
                      </Button>
                    </div> */}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Venue Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8 text-center"
          >
            {[
              {
                icon: Trophy,
                number: "6",
                label: "Premium Venues",
                description: "World-class facilities",
              },
              {
                icon: Users,
                number: "10K+",
                label: "Happy Athletes",
                description: "Served annually",
              },
              {
                icon: Calendar,
                number: "365",
                label: "Days Open",
                description: "Year-round availability",
              },
              {
                icon: Award,
                number: "50+",
                label: "Events Hosted",
                description: "Major tournaments",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border/30"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="font-serif text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Added sponsors section with carousel */}
      <section id="sponsors" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Partners
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Proud to partner with industry leaders who share our commitment to
              athletic excellence.
            </p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-2 bg-muted/50 p-2 rounded-lg">
              {["all", "apparel", "equipment", "nutrition"].map((category) => (
                <button
                  key={category}
                  onClick={() => setSponsorCategory(category)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    sponsorCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Sponsors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredSponsors.map((sponsor, index) => (
              <motion.div
                key={sponsor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-lg transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-4">
                    <img
                      src={sponsor.logo || "/placeholder.svg"}
                      alt={sponsor.name}
                      className="h-12 w-auto object-contain"
                    />
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        sponsor.tier === "platinum"
                          ? "bg-yellow-100 text-yellow-800"
                          : sponsor.tier === "gold"
                          ? "bg-orange-100 text-orange-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {sponsor.tier}
                    </span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2">{sponsor.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {sponsor.description}
                  </p>
                  <p className="text-primary font-medium text-sm mb-4">
                    {sponsor.partnership}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Since {sponsor.established}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Partnership Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 text-center"
          >
            {[
              {
                number: "15+",
                label: "Global Partners",
                description: "Industry-leading brands",
              },
              {
                number: "$2M+",
                label: "Partnership Value",
                description: "Annual investment",
              },
              {
                number: "5 Years",
                label: "Average Partnership",
                description: "Long-term relationships",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card/30 backdrop-blur-sm rounded-lg p-6 border border-border/30"
              >
                <div className="font-serif text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Added gallery section with lightbox */}
      <section id="gallery" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Gallery
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our world-class facilities and witness the excitement of
              elite athletic competition.
            </p>
          </motion.div>

          {/* Gallery Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-2 bg-background/50 p-2 rounded-lg">
              {["all", "facilities", "training", "events", "youth"].map(
                (category) => (
                  <button
                    key={category}
                    onClick={() => setGalleryFilter(category)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      galleryFilter === category
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-16">
            {filteredGalleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="relative group cursor-pointer overflow-hidden rounded-lg"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full mb-2">
                      {image.category}
                    </span>
                    <p className="text-white text-sm font-medium">
                      {image.title}
                    </p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gallery Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8 text-center"
          >
            {[
              {
                number: "500+",
                label: "Photos",
                description: "Professional captures",
              },
              {
                number: "50+",
                label: "Events",
                description: "Documented moments",
              },
              {
                number: "4K",
                label: "Resolution",
                description: "High-quality images",
              },
              {
                number: "24/7",
                label: "Updates",
                description: "Fresh content daily",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card/30 backdrop-blur-sm rounded-lg p-6 border border-border/30"
              >
                <div className="font-serif text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={
                  galleryImages[currentImageIndex]?.src || "/placeholder.svg"
                }
                alt={galleryImages[currentImageIndex]?.alt}
                className="max-w-full max-h-[80vh] object-contain"
              />

              <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-4 rounded">
                <h3 className="font-semibold mb-1">
                  {galleryImages[currentImageIndex]?.title}
                </h3>
                <p className="text-sm text-white/80">
                  {galleryImages[currentImageIndex]?.description}
                </p>
              </div>

              <button
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Contact Section with Form Functionality */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to book your next event or training session? We're here to
              help make it happen.
            </p>
          </motion.div>

          <div className="gap-12 max-w-6xl mx-auto">
            {/* Enhanced Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif text-2xl font-semibold mb-8">
                Contact Information
              </h3>

              {/* Contact Details Cards */}
              <div className="space-y-6 mb-8 md:grid md:grid-cols-2 md:gap-6">
                <Card className="p-6 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm border-border/50">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Visit Us</h4>
                      <p className="text-muted-foreground">
                        123 Sports Complex Drive
                        <br />
                        Athletic City, AC 12345, United States
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm border-border/50">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Call Us</h4>
                      <p className="text-muted-foreground">
                        +91 9999999999
                        <br />
                        +91 9999999999
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm border-border/50">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Email Us</h4>
                      <p className="text-muted-foreground">
                        info@eliteturf.com
                        <br />
                        bookings@eliteturf.com
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm border-border/50">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Operating Hours</h4>
                      <p className="text-muted-foreground">
                        Mon-Fri: 6:00 AM - 11:00 PM
                        <br />
                        Sat-Sun: 7:00 AM - 10:00 PM
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm border-border/50 hidden">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Operating Hours</h4>
                      <p className="text-muted-foreground">
                        Mon-Fri: 6:00 AM - 11:00 PM
                        <br />
                        Sat-Sun: 7:00 AM - 10:00 PM
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Enhanced Map Placeholder */}
              <Card className="overflow-hidden py-0">
                <div className="h-80  relative">
                  <div className="text-center w-full h-full">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60307.749997121566!2d72.79913258187406!3d19.14121533068961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c83c05b7fc89%3A0x324fb542f69a0e2e!2sInfiniti%20Mall%20-%20Andheri!5e0!3m2!1sen!2sin!4v1755157804644!5m2!1sen!2sin"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="text-center w-full h-full"
                    ></iframe>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
              </Card>
            </motion.div>

            {/* Enhanced Contact Form */}
            {/* <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
                <h3 className="font-serif text-2xl font-semibold mb-6">
                  Send us a Message
                </h3>

                <AnimatePresence>
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-green-800 font-medium">
                          Message sent successfully!
                        </p>
                        <p className="text-green-600 text-sm">
                          We'll get back to you within 24 hours.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3"
                    >
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <div>
                        <p className="text-red-800 font-medium">
                          Failed to send message
                        </p>
                        <p className="text-red-600 text-sm">
                          Please try again or contact us directly.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) =>
                          handleInputChange("firstName", e.target.value)
                        }
                        className={`w-full px-4 py-3 border rounded-lg bg-background transition-colors focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                          formErrors.firstName
                            ? "border-red-500"
                            : "border-input"
                        }`}
                        placeholder="John"
                      />
                      {formErrors.firstName && (
                        <p className="text-red-500 text-sm mt-1">
                          {formErrors.firstName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) =>
                          handleInputChange("lastName", e.target.value)
                        }
                        className={`w-full px-4 py-3 border rounded-lg bg-background transition-colors focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                          formErrors.lastName
                            ? "border-red-500"
                            : "border-input"
                        }`}
                        placeholder="Doe"
                      />
                      {formErrors.lastName && (
                        <p className="text-red-500 text-sm mt-1">
                          {formErrors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className={`w-full px-4 py-3 border rounded-lg bg-background transition-colors focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                          formErrors.email ? "border-red-500" : "border-input"
                        }`}
                        placeholder="john@example.com"
                      />
                      {formErrors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className={`w-full px-4 py-3 border rounded-lg bg-background transition-colors focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                          formErrors.phone ? "border-red-500" : "border-input"
                        }`}
                        placeholder="(555) 123-4567"
                      />
                      {formErrors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Inquiry Type
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) =>
                        handleInputChange("inquiryType", e.target.value)
                      }
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="booking">Venue Booking</option>
                      <option value="partnership">Partnership</option>
                      <option value="support">Technical Support</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  {formData.inquiryType === "booking" && (
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Preferred Venue{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.venue}
                          onChange={(e) =>
                            handleInputChange("venue", e.target.value)
                          }
                          className={`w-full px-4 py-3 border rounded-lg bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                            formErrors.venue ? "border-red-500" : "border-input"
                          }`}
                        >
                          <option value="">Select a venue</option>
                          <option value="championship">
                            Championship Field
                          </option>
                          <option value="training">Training Complex</option>
                          <option value="indoor">Indoor Arena</option>
                          <option value="youth">
                            Youth Development Center
                          </option>
                          <option value="tournament">Tournament Field</option>
                          <option value="community">Community Field</option>
                        </select>
                        {formErrors.venue && (
                          <p className="text-red-500 text-sm mt-1">
                            {formErrors.venue}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Preferred Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          value={formData.eventDate}
                          onChange={(e) =>
                            handleInputChange("eventDate", e.target.value)
                          }
                          min={new Date().toISOString().split("T")[0]}
                          className={`w-full px-4 py-3 border rounded-lg bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                            formErrors.eventDate
                              ? "border-red-500"
                              : "border-input"
                          }`}
                        />
                        {formErrors.eventDate && (
                          <p className="text-red-500 text-sm mt-1">
                            {formErrors.eventDate}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      className={`w-full px-4 py-3 border rounded-lg bg-background resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                        formErrors.message ? "border-red-500" : "border-input"
                      }`}
                      placeholder="Tell us about your event, training needs, or any questions you have..."
                    />
                    {formErrors.message && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.message}
                      </p>
                    )}
                    <p className="text-muted-foreground text-sm mt-1">
                      {formData.message.length}/500 characters
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 text-lg font-semibold bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </motion.div> */}
          </div>

          {/* Added contact statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 grid md:grid-cols-4 gap-8 text-center"
          >
            {[
              {
                number: "< 2hrs",
                label: "Response Time",
                description: "Average email response",
              },
              {
                number: "24/7",
                label: "Support",
                description: "Emergency assistance",
              },
              {
                number: "98%",
                label: "Satisfaction",
                description: "Customer satisfaction rate",
              },
              {
                number: "1000+",
                label: "Happy Clients",
                description: "Successful events hosted",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card/30 backdrop-blur-sm rounded-lg p-6 border border-border/30"
              >
                <div className="font-serif text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Added footer */}
      <footer className="bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-serif text-xl font-bold mb-4">Elite Turf</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Premium sports facility dedicated to athletic excellence and
                community development.
              </p>
              <div className="flex space-x-4">
                {[Shield, Heart, Trophy, Zap].map((Icon, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                ))}
              </div>
            </div>

            <div className="md:items-center md:flex md:flex-col">
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm items-start">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  +91 9999999999
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  info@eliteturf.com
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Athletic City, AC 12345
                </div>
              </div>
            </div>
          </div>

          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2024 Elite Turf. All rights reserved. Built with excellence
              for athletic champions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
