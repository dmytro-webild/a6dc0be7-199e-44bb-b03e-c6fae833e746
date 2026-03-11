"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import { CheckCircle, TrendingUp, Zap, DollarSign, Phone, Sparkles, Facebook, Linkedin, Instagram, Mail } from 'lucide-react';

const navItems = [
  { name: "Home", id: "/" },
  { name: "About", id: "about" },
  { name: "Features", id: "features" },
  { name: "Pricing", id: "pricing" },
  { name: "Contact", id: "contact" }
];

const navButton = {
  text: "Get Started",  href: "pricing"
};

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={navItems}
          button={navButton}
          brandName="LeadDock"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="Websites That Make the Phone Ring"
          description="You've been doing the hard work. We build one thing: websites that generate real calls from real homeowners. Launched in 48 hours. $1,000 flat. You own everything."
          tag="48-Hour Delivery"
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/portrait-mechanics-workshop_329181-11826.jpg"
          imageAlt="construction crew working jobsite action"
          mediaAnimation="slide-up"
          testimonials={[
            {
              name: "Mike Torres",              handle: "Roofing Business Owner",              testimonial: "Got 8 jobs booked in the first month. This thing actually works.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/foreman-with-arms-crossed_23-2147711019.jpg?_wi=1",              imageAlt: "male contractor portrait professional headshot"
            },
            {
              name: "Sarah Chen",              handle: "HVAC Contractor",              testimonial: "No contracts, no games. I own my site and I'm getting real leads. Best $1,000 I spent.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-hispanic-woman-standing-with-arms-crossed-gesture-street_839833-26383.jpg?_wi=1",              imageAlt: "female contractor business owner portrait"
            },
            {
              name: "James Rivera",              handle: "Landscaping Company",              testimonial: "Finally a website guy who speaks plain English and delivers on time. Highly recommend.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-man-suit-cloakroom_171337-19180.jpg?_wi=1",              imageAlt: "male business owner portrait photograph"
            },
            {
              name: "David Kim",              handle: "Electrical Contractor",              testimonial: "Tired of paying agencies that ghost you? This is different. Real support, real results.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/chairman-advisory-board-transmits-potential-company-expansion-plans_482257-89706.jpg?_wi=1",              imageAlt: "diverse contractor team portrait"
            }
          ]}
          buttons={[
            { text: "See Your Website in 48 Hours", href: "pricing" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Real Results"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          title="Your Old Website Was Costing You Money. This One Makes It."
          description="Mike's Roofing Site"
          subdescription="48 form submissions in 90 days"
          icon={TrendingUp}
          imageSrc="http://img.b2bpic.net/free-vector/flat-business-landing-page-template_23-2148236574.jpg"
          imageAlt="before after website comparison split"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyThree
          title="How LeadDock Works"
          description="Built for contractors who don't have time to figure out marketing. Simple. Fast. Real results."
          features={[
            {
              id: "1",              title: "Your Real Work Gets Seen",              tags: ["Photography", "Credibility"],
              imageSrc: "http://img.b2bpic.net/free-psd/car-sharing-service-landing-page-template_23-2150501995.jpg",              imageAlt: "mobile phone responsive website design"
            },
            {
              id: "2",              title: "Calls Start Coming In",              tags: ["Lead Generation", "Proven"],
              imageSrc: "http://img.b2bpic.net/free-photo/african-american-woman-using-mobile-phone_53876-96643.jpg",              imageAlt: "phone ringing incoming calls business"
            },
            {
              id: "3",              title: "You Track Every Lead",              tags: ["Analytics", "Transparent"],
              imageSrc: "http://img.b2bpic.net/free-photo/modern-work-environment-empty-office-business-industry-enterprise-culture_482257-118995.jpg",              imageAlt: "analytics dashboard metrics reporting"
            },
            {
              id: "4",              title: "Goes Live in 48 Hours",              tags: ["Speed", "Guaranteed"],
              imageSrc: "http://img.b2bpic.net/free-vector/startup-landing-page_23-2148150495.jpg",              imageAlt: "rocket launch speed fast action"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Why Contractors Trust LeadDock"
          description="Real numbers from real contractors who stopped wasting money on agencies."
          metrics={[
            { id: "1", icon: Zap, title: "Time to Live", value: "48 Hours" },
            { id: "2", icon: DollarSign, title: "One-Time Cost", value: "$1,000" },
            { id: "3", icon: Phone, title: "Avg. Calls/Month", value: "47+" },
            { id: "4", icon: TrendingUp, title: "ROI from 1 Job", value: "7-12x" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Pricing That Doesn't Trick You"
          description="No hidden fees. No surprise charges. No contracts to lock you in. This is what you pay."
          plans={[
            {
              id: "1",              price: "$1,000",              name: "Website Launch",              badge: "One-Time Cost",              badgeIcon: Sparkles,
              buttons: [{ text: "Get Started", href: "contact" }],
              features: [
                "Your real photos. Your crew. Your work.",                "Professional website design",                "Mobile responsive - works on all devices",                "Real domain name - you own it",                "48-hour launch guarantee",                "Google optimized for local search",                "Lead tracking dashboard",                "Form submissions to email"
              ]
            },
            {
              id: "2",              price: "$100/mo",              name: "Website Management",              buttons: [{ text: "Add Management", href: "contact" }],
              features: [
                "All Launch features included",                "Monthly SEO optimization",                "Software updates and security patches",                "Email support (48-hour response)",                "Performance monitoring",                "Monthly report of leads and calls",                "Minor content updates",                "Cancel anytime, no penalty"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Real Contractors. Real Results. Real Quotes."
          description="Not stock testimonials. Real contractors who have used LeadDock and boosted their business."
          testimonials={[
            {
              id: "1",              name: "Marcus Johnson",              role: "Roofing Company Owner",              testimonial: "Closed 12 jobs in the first 60 days. My phone has not stopped ringing. This paid for itself on day one.",              imageSrc: "http://img.b2bpic.net/free-photo/foreman-with-arms-crossed_23-2147711019.jpg?_wi=2",              imageAlt: "Marcus Johnson"
            },
            {
              id: "2",              name: "Elena Rodriguez",              role: "HVAC Technician",              testimonial: "I've been burned by agencies before. This is totally different. They gave me my site, my data, my everything. No games.",              imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-hispanic-woman-standing-with-arms-crossed-gesture-street_839833-26383.jpg?_wi=2",              imageAlt: "Elena Rodriguez"
            },
            {
              id: "3",              name: "Tom Hayes",              role: "Plumbing Business",              testimonial: "48 hours and my site was live. 48 hours after that, first call came in. These guys understand what contractors actually need.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-man-suit-cloakroom_171337-19180.jpg?_wi=2",              imageAlt: "Tom Hayes"
            },
            {
              id: "4",              name: "Patricia Lewis",              role: "Landscaping Owner",              testimonial: "Finally someone who speaks plain English and doesn't try to upsell me every other week. Highly recommend to any contractor tired of BS.",              imageSrc: "http://img.b2bpic.net/free-photo/chairman-advisory-board-transmits-potential-company-expansion-plans_482257-89706.jpg?_wi=2",              imageAlt: "Patricia Lewis"
            },
            {
              id: "5",              name: "Robert Chen",              role: "Electrical Contractor",              testimonial: "The ROI is ridiculous. One roofing job covered the entire cost. I'm getting more qualified leads now than I ever did with Google Ads.",              imageSrc: "http://img.b2bpic.net/free-photo/foreman-with-arms-crossed_23-2147711019.jpg?_wi=3",              imageAlt: "Robert Chen"
            },
            {
              id: "6",              name: "Angela Murphy",              role: "Home Repair Business",              testimonial: "Easy to use. Fast results. Fair price. No surprises. That's all a contractor needs. Why are other agencies so complicated?",              imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-hispanic-woman-standing-with-arms-crossed-gesture-street_839833-26383.jpg?_wi=3",              imageAlt: "Angela Murphy"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Questions Contractors Always Ask"
          description="We've heard them all. Here are the straight answers."
          faqs={[
            {
              id: "1",              title: "Do I actually own my website?",              content: "Yes. 100%. You own your domain, your hosting, your content, everything. If you ever want to leave, you take it all with you. No lock-in. We just build it, you keep it."
            },
            {
              id: "2",              title: "What if I've been burned by an agency before?",              content: "We know the pattern. Agencies overpromise, underdeliver, and ghost you after you pay. That's not us. We charge $1,000 flat upfront. You get your site in 48 hours. You see exactly what you're getting. No surprise invoices, no upsell pressure, no games."
            },
            {
              id: "3",              title: "How is this actually completed in 48 hours?",              content: "We have a proven system. We use your actual photos of your work, not stock images. We set up lead tracking, forms, and local SEO. No fancy animations or bloat—just a fast, clean site that makes phones ring. Speed is the whole point."
            },
            {
              id: "4",              title: "What if I don't have good photos of my work?",              content: "We'll shoot new ones if needed. Our process includes getting quality photos of your crew, your projects, and your finished work. Real photos of real work build trust way better than stock images."
            },
            {
              id: "5",              title: "Will this actually bring in leads?",              content: "It depends on your area and your trade, but yes. The site is optimized for local Google search. Homeowners searching 'roofer near me' or 'HVAC repair' will find you. Form submissions go straight to your email. Every lead is tracked and reported."
            },
            {
              id: "6",              title: "What if I need to cancel?",              content: "Cancel anytime. No penalty. If you're on the $100/month management plan, you can stop whenever you want. Your site stays live. You keep everything. We don't hold your data or your site hostage."
            },
            {
              id: "7",              title: "How much does lead generation cost?",              content: "We don't charge per lead. We charge a flat $1,000 for the site and $100/month if you want ongoing management and updates. You control how much you spend on ads if you want them. We just build the site that converts traffic into calls."
            },
            {
              id: "8",              title: "Will my competitors see this and copy it?",              content: "Sure, but they won't move as fast as you. You'll already have 3 months of lead flow before they even find out about us. Speed to market is the advantage. Get ahead now."
            }
          ]}
          textboxLayout="default"
          faqsAnimation="slide-up"
          animationType="smooth"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="LeadDock"
          copyrightText="© 2025 LeadDock. All rights reserved. Website ownership stays with you."
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Linkedin, href: "https://linkedin.com", ariaLabel: "LinkedIn" },
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Mail, href: "mailto:hello@leadock.com", ariaLabel: "Email" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
