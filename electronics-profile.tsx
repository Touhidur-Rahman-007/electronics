"use client";

import { Metadata } from "next";
import { useEffect, useState, useRef } from "react";

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://yourelectronicsstore.com"),
  title: {
    default: "Your Electronics Store | Premium Gadgets & Tech Solutions",
    template: "%s | Your Electronics Store",
  },
  description:
    "Discover cutting-edge electronics and premium gadgets at Your Electronics Store. From smartphones to smart home devices, find the latest technology innovations.",
  keywords: [
    "electronics store",
    "premium gadgets",
    "smartphones",
    "smart home",
    "tech accessories",
    "latest technology",
    "consumer electronics",
  ],
  authors: [{ name: "Your Electronics Store" }],
  creator: "Your Electronics Store",
  publisher: "Your Electronics Store",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourelectronicsstore.com",
    siteName: "Your Electronics Store",
    title: "Your Electronics Store | Premium Gadgets & Tech Solutions",
    description: "Cutting-edge electronics and premium gadgets.",
    images: [
      {
        url: "/og-electronics.jpg",
        width: 1200,
        height: 630,
        alt: "Your Electronics Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Electronics Store | Premium Gadgets",
    description: "Cutting-edge electronics and premium gadgets.",
    images: ["/twitter-electronics.jpg"],
    creator: "@yourelectronics",
  },
  alternates: {
    canonical: "https://yourelectronicsstore.com",
  },
};

// Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ElectronicsStore",
  name: "Your Electronics Store",
  description: "Premium gadgets and tech solutions",
  url: "https://yourelectronicsstore.com",
  logo: "https://yourelectronicsstore.com/logo.png",
  priceRange: "$$",
  image: "https://yourelectronicsstore.com/store-image.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "789 Tech Avenue",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    postalCode: "94105",
    addressCountry: "US",
  },
  sameAs: [
    "https://twitter.com/yourelectronics",
    "https://youtube.com/yourelectronics",
    "https://instagram.com/yourelectronics",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Electronics Categories",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Smartphones" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Laptops" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Smart Home" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Audio" } },
    ],
  },
};

export default function ElectronicsProfile() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800&family=Rajdhani:wght@300;400;500;600;700&display=swap");

        :root {
          --bg-dark: #0a0a0f;
          --bg-card: #12121a;
          --bg-elevated: #1a1a25;
          --primary-cyan: #00f0ff;
          --primary-blue: #0080ff;
          --accent-purple: #8b5cf6;
          --accent-pink: #ec4899;
          --text-white: #ffffff;
          --text-gray: #94a3b8;
          --text-muted: #64748b;
          --gradient-cyber: linear-gradient(135deg, #00f0ff, #0080ff, #8b5cf6);
          --glow-cyan: 0 0 30px rgba(0, 240, 255, 0.3);
          --glow-strong: 0 0 60px rgba(0, 240, 255, 0.5);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: "Rajdhani", sans-serif;
          background: var(--bg-dark);
          color: var(--text-white);
          overflow-x: hidden;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glowPulse {
          0%, 100% {
            box-shadow: var(--glow-cyan);
          }
          50% {
            box-shadow: var(--glow-strong);
          }
        }

        @keyframes scanLine {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100vh);
          }
        }

        @keyframes gradientFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotateX(0);
          }
          50% {
            transform: translateY(-20px) rotateX(5deg);
          }
        }

        @keyframes borderGlow {
          0%, 100% {
            border-color: rgba(0, 240, 255, 0.3);
          }
          50% {
            border-color: rgba(0, 240, 255, 0.8);
          }
        }

        @keyframes typewriter {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes blink {
          0%, 50% {
            opacity: 1;
          }
          51%, 100% {
            opacity: 0;
          }
        }

        @keyframes slideIn {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes rotateGlow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .main-container {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
        }

        /* Background Effects */
        .grid-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
          background-image: 
            linear-gradient(rgba(0, 240, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }

        .scan-line {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--primary-cyan), transparent);
          animation: scanLine 8s linear infinite;
          pointer-events: none;
          z-index: 1;
          opacity: 0.3;
        }

        .glow-orb {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          filter: blur(100px);
        }

        .orb-1 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(0, 240, 255, 0.15), transparent);
          top: -10%;
          right: -10%;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent);
          bottom: 10%;
          left: -5%;
        }

        .orb-3 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(0, 128, 255, 0.1), transparent);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        /* Header */
        header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1.5rem 4rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(10, 10, 15, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 240, 255, 0.1);
        }

        .logo {
          font-family: "Orbitron", sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          background: var(--gradient-cyber);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientFlow 3s ease infinite;
          text-decoration: none;
          letter-spacing: 3px;
        }

        nav {
          display: flex;
          gap: 3rem;
        }

        nav a {
          color: var(--text-gray);
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          transition: all 0.3s ease;
          position: relative;
        }

        nav a::before {
          content: "";
          position: absolute;
          bottom: -6px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-cyber);
          transition: width 0.3s ease;
        }

        nav a:hover {
          color: var(--primary-cyan);
          text-shadow: 0 0 20px rgba(0, 240, 255, 0.5);
        }

        nav a:hover::before {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          z-index: 10;
          padding: 8rem 4rem 4rem;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        .hero-content {
          position: relative;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(0, 240, 255, 0.1);
          border: 1px solid rgba(0, 240, 255, 0.3);
          border-radius: 4px;
          margin-bottom: 2rem;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--primary-cyan);
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
        }

        .hero-badge::before {
          content: "";
          width: 8px;
          height: 8px;
          background: var(--primary-cyan);
          border-radius: 50%;
          animation: blink 1s ease infinite;
        }

        .hero h1 {
          font-family: "Orbitron", sans-serif;
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: 0.2s;
        }

        .hero h1 .gradient-text {
          background: var(--gradient-cyber);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientFlow 3s ease infinite;
        }

        .hero-description {
          font-size: 1.15rem;
          color: var(--text-gray);
          line-height: 1.8;
          margin-bottom: 2.5rem;
          max-width: 500px;
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: 0.4s;
        }

        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: 0.6s;
        }

        .btn-cyber {
          padding: 1rem 2.5rem;
          background: var(--gradient-cyber);
          background-size: 200% 200%;
          border: none;
          border-radius: 4px;
          color: var(--bg-dark);
          font-family: "Rajdhani", sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: gradientFlow 3s ease infinite;
          position: relative;
          overflow: hidden;
        }

        .btn-cyber:hover {
          transform: translateY(-3px);
          box-shadow: var(--glow-strong);
        }

        .btn-ghost {
          padding: 1rem 2.5rem;
          background: transparent;
          border: 1px solid rgba(0, 240, 255, 0.5);
          border-radius: 4px;
          color: var(--primary-cyan);
          font-family: "Rajdhani", sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-ghost:hover {
          background: rgba(0, 240, 255, 0.1);
          border-color: var(--primary-cyan);
          box-shadow: var(--glow-cyan);
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .product-showcase {
          width: 400px;
          height: 400px;
          position: relative;
          animation: float 6s ease-in-out infinite;
        }

        .product-frame {
          width: 100%;
          height: 100%;
          background: var(--bg-card);
          border: 1px solid rgba(0, 240, 255, 0.3);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          animation: borderGlow 3s ease-in-out infinite;
        }

        .product-frame::before {
          content: "";
          position: absolute;
          inset: -2px;
          background: var(--gradient-cyber);
          border-radius: 22px;
          z-index: -1;
          opacity: 0.3;
          animation: rotateGlow 10s linear infinite;
        }

        .product-icon {
          width: 150px;
          height: 150px;
        }

        .product-icon svg {
          width: 100%;
          height: 100%;
          stroke: var(--primary-cyan);
          stroke-width: 1;
          fill: none;
        }

        .floating-specs {
          position: absolute;
          background: rgba(18, 18, 26, 0.9);
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          font-size: 0.75rem;
          color: var(--text-gray);
        }

        .spec-1 {
          top: 20%;
          left: -20%;
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.8s;
          opacity: 0;
        }

        .spec-2 {
          bottom: 30%;
          right: -25%;
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 1s;
          opacity: 0;
        }

        .spec-3 {
          bottom: 10%;
          left: -15%;
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 1.2s;
          opacity: 0;
        }

        .spec-label {
          color: var(--primary-cyan);
          font-weight: 600;
          margin-bottom: 0.25rem;
          font-size: 0.65rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        /* Stats Section */
        .stats {
          padding: 6rem 4rem;
          position: relative;
          z-index: 10;
          background: linear-gradient(180deg, transparent, rgba(0, 240, 255, 0.02), transparent);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .stat-card {
          background: var(--bg-card);
          border: 1px solid rgba(0, 240, 255, 0.1);
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: var(--gradient-cyber);
          transform: scaleX(0);
          transition: transform 0.4s ease;
        }

        .stat-card:hover::before {
          transform: scaleX(1);
        }

        .stat-card:hover {
          border-color: rgba(0, 240, 255, 0.3);
          transform: translateY(-5px);
          box-shadow: var(--glow-cyan);
        }

        .stat-number {
          font-family: "Orbitron", sans-serif;
          font-size: 3rem;
          font-weight: 700;
          background: var(--gradient-cyber);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        /* Categories Section */
        .categories {
          padding: 8rem 4rem;
          position: relative;
          z-index: 10;
        }

        .section-header {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 5rem;
        }

        .section-tag {
          display: inline-block;
          padding: 0.4rem 1rem;
          background: rgba(0, 240, 255, 0.1);
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--primary-cyan);
          margin-bottom: 1.5rem;
        }

        .section-title {
          font-family: "Orbitron", sans-serif;
          font-size: 2.8rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .section-description {
          font-size: 1rem;
          color: var(--text-gray);
          line-height: 1.8;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .category-card {
          background: var(--bg-card);
          border: 1px solid rgba(0, 240, 255, 0.1);
          border-radius: 16px;
          padding: 2.5rem 2rem;
          text-align: center;
          transition: all 0.4s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .category-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0, 240, 255, 0.05), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .category-card:hover::after {
          opacity: 1;
        }

        .category-card:hover {
          border-color: rgba(0, 240, 255, 0.4);
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), var(--glow-cyan);
        }

        .category-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 1.5rem;
          background: rgba(0, 240, 255, 0.1);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.4s ease;
        }

        .category-card:hover .category-icon {
          background: rgba(0, 240, 255, 0.2);
          box-shadow: var(--glow-cyan);
        }

        .category-icon svg {
          width: 32px;
          height: 32px;
          stroke: var(--primary-cyan);
          stroke-width: 1.5;
          fill: none;
        }

        .category-name {
          font-family: "Orbitron", sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--text-white);
        }

        .category-count {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Features Section */
        .features {
          padding: 8rem 4rem;
          background: var(--bg-card);
          position: relative;
          z-index: 10;
        }

        .features-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }

        .features-content {
          padding-right: 2rem;
        }

        .features-list {
          margin-top: 3rem;
        }

        .feature-item {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem 0;
          border-bottom: 1px solid rgba(0, 240, 255, 0.1);
        }

        .feature-icon-small {
          width: 50px;
          height: 50px;
          min-width: 50px;
          background: rgba(0, 240, 255, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .feature-icon-small svg {
          width: 24px;
          height: 24px;
          stroke: var(--primary-cyan);
          stroke-width: 1.5;
          fill: none;
        }

        .feature-text h4 {
          font-family: "Orbitron", sans-serif;
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .feature-text p {
          font-size: 0.9rem;
          color: var(--text-gray);
          line-height: 1.6;
        }

        .features-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .tech-display {
          width: 100%;
          aspect-ratio: 1;
          max-width: 400px;
          background: var(--bg-elevated);
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: 20px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          padding: 2rem;
        }

        .tech-item {
          background: var(--bg-dark);
          border: 1px solid rgba(0, 240, 255, 0.1);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          transition: all 0.3s ease;
        }

        .tech-item:hover {
          border-color: var(--primary-cyan);
          box-shadow: var(--glow-cyan);
        }

        .tech-item svg {
          width: 40px;
          height: 40px;
          stroke: var(--primary-cyan);
          stroke-width: 1;
          fill: none;
          margin-bottom: 1rem;
        }

        .tech-item span {
          font-size: 0.75rem;
          color: var(--text-gray);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Contact Section */
        .contact {
          padding: 8rem 4rem;
          position: relative;
          z-index: 10;
        }

        .contact-container {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 4rem;
        }

        .contact-card {
          background: var(--bg-card);
          border: 1px solid rgba(0, 240, 255, 0.1);
          border-radius: 12px;
          padding: 2rem;
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          border-color: rgba(0, 240, 255, 0.3);
          box-shadow: var(--glow-cyan);
        }

        .contact-icon {
          width: 50px;
          height: 50px;
          margin: 0 auto 1rem;
          background: rgba(0, 240, 255, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-icon svg {
          width: 24px;
          height: 24px;
          stroke: var(--primary-cyan);
          stroke-width: 1.5;
          fill: none;
        }

        .contact-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 0.5rem;
        }

        .contact-value {
          font-size: 0.95rem;
          color: var(--text-white);
        }

        /* Footer */
        footer {
          padding: 3rem 4rem;
          border-top: 1px solid rgba(0, 240, 255, 0.1);
          position: relative;
          z-index: 10;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-logo {
          font-family: "Orbitron", sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          background: var(--gradient-cyber);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-text {
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .footer-social {
          display: flex;
          gap: 1rem;
        }

        .social-btn {
          width: 40px;
          height: 40px;
          background: var(--bg-card);
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .social-btn:hover {
          border-color: var(--primary-cyan);
          box-shadow: var(--glow-cyan);
        }

        .social-btn svg {
          width: 18px;
          height: 18px;
          fill: var(--text-gray);
          transition: fill 0.3s ease;
        }

        .social-btn:hover svg {
          fill: var(--primary-cyan);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero h1 {
            font-size: 3rem;
          }

          .hero-description {
            margin: 0 auto 2.5rem;
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-visual {
            display: none;
          }

          .stats-grid,
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-container {
            grid-template-columns: 1fr;
          }

          .features-visual {
            order: -1;
          }

          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          header {
            padding: 1rem 2rem;
          }

          nav {
            display: none;
          }

          .hero {
            padding: 6rem 2rem 4rem;
          }

          .hero h1 {
            font-size: 2.2rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }

          .stats,
          .categories,
          .features,
          .contact {
            padding: 4rem 2rem;
          }

          .stats-grid,
          .categories-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 2rem;
          }

          .footer-content {
            flex-direction: column;
            gap: 1.5rem;
            text-align: center;
          }
        }
      `}</style>

      <div className="main-container">
        <div className="grid-bg" aria-hidden="true" />
        <div className="scan-line" aria-hidden="true" />
        <div className="glow-orb orb-1" aria-hidden="true" />
        <div className="glow-orb orb-2" aria-hidden="true" />
        <div className="glow-orb orb-3" aria-hidden="true" />

        <header role="banner">
          <a href="/" className="logo" aria-label="Home">
            NEXUS
          </a>
          <nav role="navigation" aria-label="Main navigation">
            <a href="#products">Products</a>
            <a href="#categories">Categories</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <main>
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-container">
              <div className="hero-content">
                <div className="hero-badge">Now Available</div>
                <h1 id="hero-title">
                  The Future of
                  <br />
                  <span className="gradient-text">Technology</span>
                </h1>
                <p className="hero-description">
                  Experience cutting-edge innovation with our premium selection
                  of electronics and gadgets. Where technology meets
                  excellence.
                </p>
                <div className="hero-buttons">
                  <button className="btn-cyber" type="button">
                    Explore Products
                  </button>
                  <button className="btn-ghost" type="button">
                    Learn More
                  </button>
                </div>
              </div>
              <div className="hero-visual" aria-hidden="true">
                <div className="product-showcase">
                  <div className="product-frame">
                    <div className="product-icon">
                      <svg viewBox="0 0 150 150">
                        <rect x="20" y="30" width="110" height="80" rx="8" />
                        <rect x="50" y="115" width="50" height="5" rx="2" />
                        <circle cx="75" cy="110" r="3" />
                      </svg>
                    </div>
                  </div>
                  <div className="floating-specs spec-1">
                    <div className="spec-label">Resolution</div>
                    <div>8K Ultra HD</div>
                  </div>
                  <div className="floating-specs spec-2">
                    <div className="spec-label">Refresh Rate</div>
                    <div>240Hz</div>
                  </div>
                  <div className="floating-specs spec-3">
                    <div className="spec-label">Response</div>
                    <div>0.5ms</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="stats" aria-label="Store Statistics">
            <div className="stats-grid">
              <article className="stat-card">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Products</div>
              </article>
              <article className="stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">Brands</div>
              </article>
              <article className="stat-card">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Customers</div>
              </article>
              <article className="stat-card">
                <div className="stat-number">4.9</div>
                <div className="stat-label">Rating</div>
              </article>
            </div>
          </section>

          <section
            className="categories"
            id="categories"
            aria-labelledby="categories-title"
          >
            <div className="section-header">
              <span className="section-tag">Browse</span>
              <h2 id="categories-title" className="section-title">
                Product Categories
              </h2>
              <p className="section-description">
                Explore our extensive collection of premium electronics across
                multiple categories
              </p>
            </div>
            <div className="categories-grid">
              <article className="category-card">
                <div className="category-icon">
                  <svg viewBox="0 0 24 24">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12" y2="18" />
                  </svg>
                </div>
                <h3 className="category-name">Smartphones</h3>
                <p className="category-count">2,500+ Products</p>
              </article>
              <article className="category-card">
                <div className="category-icon">
                  <svg viewBox="0 0 24 24">
                    <rect x="2" y="4" width="20" height="14" rx="2" />
                    <line x1="6" y1="21" x2="18" y2="21" />
                    <line x1="12" y1="18" x2="12" y2="21" />
                  </svg>
                </div>
                <h3 className="category-name">Laptops</h3>
                <p className="category-count">1,800+ Products</p>
              </article>
              <article className="category-card">
                <div className="category-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9,22 9,12 15,12 15,22" />
                  </svg>
                </div>
                <h3 className="category-name">Smart Home</h3>
                <p className="category-count">3,200+ Products</p>
              </article>
              <article className="category-card">
                <div className="category-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                  </svg>
                </div>
                <h3 className="category-name">Audio</h3>
                <p className="category-count">2,100+ Products</p>
              </article>
            </div>
          </section>

          <section className="features" id="products" aria-labelledby="features-title">
            <div className="features-container">
              <div className="features-content">
                <span className="section-tag">Why Choose Us</span>
                <h2 id="features-title" className="section-title">
                  Premium Experience
                </h2>
                <div className="features-list">
                  <div className="feature-item">
                    <div className="feature-icon-small">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    </div>
                    <div className="feature-text">
                      <h4>Authentic Products</h4>
                      <p>
                        100% genuine products with manufacturer warranty and
                        quality assurance.
                      </p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon-small">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12,6 12,12 16,14" />
                      </svg>
                    </div>
                    <div className="feature-text">
                      <h4>Express Delivery</h4>
                      <p>
                        Same-day and next-day delivery options for your urgent
                        needs.
                      </p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon-small">
                      <svg viewBox="0 0 24 24">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </div>
                    <div className="feature-text">
                      <h4>24/7 Support</h4>
                      <p>
                        Round-the-clock customer support to assist you anytime.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="features-visual" aria-hidden="true">
                <div className="tech-display">
                  <div className="tech-item">
                    <svg viewBox="0 0 24 24">
                      <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3" />
                    </svg>
                    <span>Fast Shipping</span>
                  </div>
                  <div className="tech-item">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                    <span>Secure</span>
                  </div>
                  <div className="tech-item">
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                    <span>Premium</span>
                  </div>
                  <div className="tech-item">
                    <svg viewBox="0 0 24 24">
                      <path d="M23 6l-9.5 9.5-5-5L1 18" />
                      <path d="M17 6h6v6" />
                    </svg>
                    <span>Trending</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            className="contact"
            id="contact"
            aria-labelledby="contact-title"
          >
            <div className="contact-container">
              <span className="section-tag">Get in Touch</span>
              <h2 id="contact-title" className="section-title">
                Contact Us
              </h2>
              <div className="contact-grid">
                <div className="contact-card">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">789 Tech Ave, San Francisco</div>
                </div>
                <div className="contact-card">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">+1 (415) 555-0123</div>
                </div>
                <div className="contact-card">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">hello@nexustech.com</div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer role="contentinfo">
          <div className="footer-content">
            <div className="footer-logo">NEXUS</div>
            <div className="footer-text">
              © 2024 Nexus Electronics. All rights reserved.
            </div>
            <div className="footer-social">
              <button className="social-btn" aria-label="Twitter">
                <svg viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </button>
              <button className="social-btn" aria-label="YouTube">
                <svg viewBox="0 0 24 24">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75,15.02 15.5,11.75 9.75,8.48" />
                </svg>
              </button>
              <button className="social-btn" aria-label="Instagram">
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
