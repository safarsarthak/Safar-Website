import React from 'react';
import Header from '@/components/Header'; import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection'; import ServicesSection from '@/app/components/ServicesSection'; import WhyChooseUsSection from '@/app/components/WhyChooseUsSection'; import ClientsSection from '@/app/components/ClientsSection'; import TestimonialsSection from '@/app/components/TestimonialsSection'; import ContactSection from '@/app/components/ContactSection';
export default function HomePage(){return <main className="min-h-screen bg-background overflow-x-hidden"><Header/><HeroSection/><ServicesSection/><WhyChooseUsSection/><ClientsSection/><TestimonialsSection/><ContactSection/><Footer/></main>}
