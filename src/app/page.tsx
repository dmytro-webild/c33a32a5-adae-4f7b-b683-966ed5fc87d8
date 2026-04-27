"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-radial"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Location",
          id: "#location",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Hauptwache 1"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Frankfurt’s Most Connected Business Address"
      description="Premium workspace in the heart of Hauptwache — where visibility meets opportunity."
      buttons={[
        {
          text: "Book a Tour",
          href: "#contact",
        },
        {
          text: "Check Availability",
          href: "#features",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/street-view-frankfurt-downtown-germany_1268-20879.jpg?_wi=1",
          imageAlt: "Modern office space at Hauptwache",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-organization_1098-12848.jpg",
          imageAlt: "Workspace interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-hispanic-business-man_23-2151020303.jpg",
          imageAlt: "Premium office view",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-blur-hotel-interior_1203-8515.jpg",
          imageAlt: "Executive workspace",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/computer-screen-showing-financial-information-office-workspace_53876-16526.jpg",
          imageAlt: "Modern business hub",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-business-environment_23-2150970239.jpg",
          imageAlt: "Hauptwache city view",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Müller",
          date: "Oct 2023",
          title: "CEO, FinanceCorp",
          quote: "A great place in Frankfurt — everything you need is right here.",
          tag: "Tenant",
          avatarSrc: "http://img.b2bpic.net/free-photo/successful-senior-businessman-standing-window_1262-3120.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/street-view-frankfurt-downtown-germany_1268-20879.jpg?_wi=2",
          imageAlt: "professional business portrait",
        },
        {
          id: "2",
          name: "Michael Schmidt",
          date: "Nov 2023",
          title: "Founder, TechStart",
          quote: "Best location in the city. Easy access, vibrant atmosphere.",
          tag: "Partner",
          avatarSrc: "http://img.b2bpic.net/free-photo/businesswoman-office-engages-communication-virtual-presentation-talking_482257-133582.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-content-pretty-businesswoman-glasses_1262-1740.jpg",
          imageAlt: "professional business portrait",
        },
        {
          id: "3",
          name: "Elena Weber",
          date: "Dec 2023",
          title: "Director, CreativeHub",
          quote: "Always busy, which shows how popular and central it is.",
          tag: "Tenant",
          avatarSrc: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-successful-entrepreneur_1098-3855.jpg",
          imageAlt: "professional business portrait",
        },
        {
          id: "4",
          name: "David Koch",
          date: "Jan 2024",
          title: "Consultant",
          quote: "Beautiful surroundings and a strong business presence.",
          tag: "User",
          avatarSrc: "http://img.b2bpic.net/free-photo/meeting-room_1098-19954.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-speed-optical-cable-fast-data-broadband-transfer-fiber-connection-abstract-tech-background_272375-5414.jpg?_wi=1",
          imageAlt: "professional business portrait",
        },
        {
          id: "5",
          name: "Julia Hoffmann",
          date: "Feb 2024",
          title: "Partner, LawFirm",
          quote: "Finally a modern building that matches the energy of the area.",
          tag: "Tenant",
          avatarSrc: "http://img.b2bpic.net/free-photo/empty-startup-coworking-space-with-office-workspaces-computers-professional-business-space-company-department-spacious-agency-building-interior-modern-executive-environment_482257-67835.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/town-square_1359-844.jpg",
          imageAlt: "professional business portrait",
        },
      ]}
      title="Trusted by Frankfurt's Finest"
      description="Unlike many nearby places, this space is designed for reliability, comfort, and professional performance."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Prime Central Location",
          description: "Located at Hauptwache, the city's most iconic central transit and shopping hub.",
          imageSrc: "http://img.b2bpic.net/free-photo/meeting-room_1098-19954.jpg",
        },
        {
          title: "Unmatched Connectivity",
          description: "Seamless access to all U-Bahn and S-Bahn lines right outside your office.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-speed-optical-cable-fast-data-broadband-transfer-fiber-connection-abstract-tech-background_272375-5414.jpg?_wi=2",
        },
        {
          title: "Modern Spaces",
          description: "High-end, customizable interior design that reflects professional prestige.",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-startup-coworking-space-with-office-workspaces-computers-professional-business-space-company-department-spacious-agency-building-interior-modern-executive-environment_482257-67835.jpg",
        },
        {
          title: "Built for Productivity",
          description: "High-speed infrastructure and 24/7 access to meet your business timeline.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-business-team-discussing-report-sitting-meeting-table-with-monitor-holding-looking-documents-business-meeting-teamwork-concept_74855-11909.jpg",
        },
      ]}
      title="Prime Business Infrastructure"
      description="Designed to support growth, productivity, and professional excellence in the heart of Frankfurt."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Why Location Matters"
      tag="Visibility & Impact"
      metrics={[
        {
          id: "m1",
          value: "100K+",
          description: "Daily Foot Traffic",
        },
        {
          id: "m2",
          value: "100%",
          description: "Transport Hub Access",
        },
        {
          id: "m3",
          value: "24/7",
          description: "Premium Security",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="location" data-section="location">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Be where Frankfurt moves. Situated in the busiest square of the city, we put your brand at the epicenter of business and retail. ",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/town-square_1359-844.jpg",
          alt: "Frankfurt Hauptwache",
        },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Is it noisy?",
          content: "Our high-end soundproofing provides a quiet oasis in the middle of the lively plaza.",
        },
        {
          id: "q2",
          title: "Is the service reliable?",
          content: "Unlike older buildings, we provide dedicated support and modern facility management.",
        },
        {
          id: "q3",
          title: "Is it efficient?",
          content: "Our space is designed specifically for productivity and modern business agility.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-beautiful-woman-standing-reception_1303-22686.jpg"
      mediaAnimation="blur-reveal"
      title="The Upgraded Experience"
      description="Why choose our modern space over traditional crowded buildings?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Limited Availability"
      title="Secure Your Space in Frankfurt’s Most Valuable Location"
      description="Schedule your personalized tour today."
      buttons={[
        {
          text: "Book a Tour",
          href: "#",
        },
        {
          text: "Request Info",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="HAUPTWACHE 1"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Use",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
