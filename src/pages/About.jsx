// About.jsx
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="mt-16 px-4 max-w-6xl mx-auto py-12">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:text-indigo-500">Home</Link> / 
        <span className="text-indigo-500"> About Us</span>
      </p>

      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About Us</h1>
        <div className="w-24 h-1 bg-indigo-500 rounded-full mx-auto"></div>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          We're on a mission to provide the best shopping experience with quality products and exceptional service.
        </p>
      </div>

      {/* Story Section */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
        <div className="flex-1">
          <img 
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600" 
            alt="Our Story"
            className="rounded-lg shadow-lg w-full object-cover h-80"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Founded in 2024, we started with a simple idea: to create an online marketplace 
            that puts customers first. What began as a small venture has grown into a trusted 
            destination for thousands of happy customers.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our journey has been driven by passion, innovation, and an unwavering commitment 
            to quality. We believe that everyone deserves access to great products at fair prices.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, we're proud to serve a growing community of shoppers who trust us for their 
            everyday needs and special occasions alike.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed">
            To empower customers by providing high-quality products, seamless shopping experiences, 
            and exceptional value that exceeds expectations.
          </p>
        </div>
        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Vision</h3>
          <p className="text-gray-600 leading-relaxed">
            To become the most trusted and customer-centric online marketplace, setting new 
            standards for quality, service, and innovation.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">Our Core Values</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Quality First</h4>
            <p className="text-sm text-gray-600">We never compromise on quality</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Customer Centric</h4>
            <p className="text-sm text-gray-600">Your satisfaction is our priority</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Trust & Transparency</h4>
            <p className="text-sm text-gray-600">Honest and open in all we do</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Innovation</h4>
            <p className="text-sm text-gray-600">Always evolving to serve you better</p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">Meet Our Leadership</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "John Doe", role: "CEO & Founder", image: "https://randomuser.me/api/portraits/men/1.jpg" },
            { name: "Jane Smith", role: "Head of Operations", image: "https://randomuser.me/api/portraits/women/2.jpg" },
            { name: "Mike Johnson", role: "Customer Experience Lead", image: "https://randomuser.me/api/portraits/men/3.jpg" }
          ].map((member, index) => (
            <div key={index} className="text-center">
              <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h4 className="font-semibold text-gray-800">{member.name}</h4>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;