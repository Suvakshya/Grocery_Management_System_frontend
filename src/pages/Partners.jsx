// Partners.jsx
import { Link } from "react-router-dom";

const Partners = () => {
  const partners = [
    { id: 1, name: "TechCorp", logo: "https://via.placeholder.com/150x80?text=TechCorp", description: "Technology Partner" },
    { id: 2, name: "Global Logistics", logo: "https://via.placeholder.com/150x80?text=Global+Logistics", description: "Shipping Partner" },
    { id: 3, name: "SecurePay", logo: "https://via.placeholder.com/150x80?text=SecurePay", description: "Payment Partner" },
    { id: 4, name: "BrandX", logo: "https://via.placeholder.com/150x80?text=BrandX", description: "Supplier Partner" },
    { id: 5, name: "Digital Solutions", logo: "https://via.placeholder.com/150x80?text=Digital+Solutions", description: "Technology Partner" },
    { id: 6, name: "FastDelivery", logo: "https://via.placeholder.com/150x80?text=FastDelivery", description: "Logistics Partner" },
  ];

  const benefits = [
    {
      title: "Increased Visibility",
      description: "Reach millions of customers through our platform",
      icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    },
    {
      title: "Dedicated Support",
      description: "Get priority assistance from our partner success team",
      icon: "M18.364 5.636L9.172 14.828M6.343 6.343L15.535 15.535M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    },
    {
      title: "Marketing Resources",
      description: "Access co-marketing opportunities and resources",
      icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
    },
    {
      title: "Analytics Dashboard",
      description: "Track performance with real-time analytics",
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    },
  ];

  return (
    <div className="mt-16 px-4 max-w-6xl mx-auto py-12">
      <p className="text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:text-indigo-500">Home</Link> / 
        <span className="text-indigo-500"> Partners</span>
      </p>

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Partners</h1>
        <div className="w-24 h-1 bg-indigo-500 rounded-full mx-auto"></div>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          Collaborating with industry leaders to deliver the best experience for our customers.
        </p>
      </div>

      {/* Partner Logos */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">Our Trusted Partners</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map(partner => (
            <div key={partner.id} className="border border-gray-200 rounded-lg p-4 text-center hover:shadow-md transition">
              <img src={partner.logo} alt={partner.name} className="w-full h-16 object-contain mb-3" />
              <p className="text-sm font-semibold text-gray-800">{partner.name}</p>
              <p className="text-xs text-gray-500">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">Why Partner With Us?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={benefit.icon}></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{benefit.title}</h3>
              <p className="text-sm text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories */}
      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">Success Stories</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-indigo-600">JD</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">John's Electronics</h4>
                <p className="text-sm text-gray-500">Partner since 2023</p>
              </div>
            </div>
            <p className="text-gray-600 italic">
              "Partnering with this platform has been transformative for our business. 
              Our sales have increased by 150% in just 6 months!"
            </p>
          </div>
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-indigo-600">SF</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Style Fashion</h4>
                <p className="text-sm text-gray-500">Partner since 2022</p>
              </div>
            </div>
            <p className="text-gray-600 italic">
              "The support and resources provided have been exceptional. We've expanded 
              our reach to millions of new customers."
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-600 rounded-lg p-8 text-center text-white">
        <h3 className="text-2xl font-semibold mb-3">Ready to Partner With Us?</h3>
        <p className="mb-6 opacity-90">Join our network of trusted partners and grow your business.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-6 py-2 bg-white text-indigo-600 rounded hover:bg-gray-100 transition font-medium">
            Become a Partner
          </button>
          <button className="px-6 py-2 border-2 border-white text-white rounded hover:bg-white hover:text-indigo-600 transition">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};

export default Partners;