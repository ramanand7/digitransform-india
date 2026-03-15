// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/home/Hero';
import StatsBar from '../components/home/StatsBar';
import Problem from '../components/home/Problem';
import ServicesOverview from '../components/home/ServicesOverview';
import ServicesDetail from '../components/home/ServicesDetail';
import WhyUs from '../components/home/WhyUs';
import FeaturedWork from '../components/home/FeaturedWork';
import CaseStudy from '../components/home/CaseStudy';
import Packages from '../components/home/Packages';
import Testimonials from '../components/home/Testimonials';
import About from '../components/home/About';
import CTABanner from '../components/home/CTABanner';

const Home = () => (
  <>
    <Hero />
    <StatsBar />
    <Problem />
    <ServicesOverview />
    <ServicesDetail />
    <WhyUs />
    <FeaturedWork />
    <CaseStudy />
    <Packages />
    <Testimonials />
    <About />
    <CTABanner />
  </>
);

export default Home;
