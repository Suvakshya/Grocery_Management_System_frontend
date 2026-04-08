// Careers.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

const Careers = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const departments = ["all", "Management", "Store Operations", "Delivery", "Warehouse", "Customer Service", "Quality Control"];
  
  const jobs = [
    { 
      id: 1, 
      title: "Store Manager", 
      department: "Management", 
      location: "Multiple Locations", 
      type: "Full-time", 
      salary: "Rs. 50,000 - Rs. 80,000/month",
      description: "Oversee daily store operations, manage staff, ensure customer satisfaction, and drive sales growth.",
      requirements: ["5+ years retail management experience", "Strong leadership skills", "Inventory management expertise"]
    },
    { 
      id: 2, 
      title: "Assistant Store Manager", 
      department: "Management", 
      location: "Multiple Locations", 
      type: "Full-time", 
      salary: "Rs. 35,000 - Rs. 50,000/month",
      description: "Support store manager in daily operations, staff supervision, and customer service.",
      requirements: ["3+ years retail experience", "Team management skills", "Customer service oriented"]
    },
    { 
      id: 3, 
      title: "Department Manager - Produce", 
      department: "Management", 
      location: "Multiple Locations", 
      type: "Full-time", 
      salary: "Rs. 40,000 - Rs. 60,000/month",
      description: "Manage fresh produce section, ensure quality standards, and train staff.",
      requirements: ["Knowledge of fruits & vegetables", "Inventory management", "Leadership skills"]
    },
    { 
      id: 4, 
      title: "Grocery Seller / Sales Associate", 
      department: "Store Operations", 
      location: "Multiple Locations", 
      type: "Full-time/Part-time", 
      salary: "Rs. 15,000 - Rs. 25,000/month",
      description: "Assist customers, stock shelves, maintain store cleanliness, and process transactions.",
      requirements: ["High school diploma", "Good communication skills", "Basic math skills"]
    },
    { 
      id: 5, 
      title: "Retail Associate", 
      department: "Store Operations", 
      location: "Multiple Locations", 
      type: "Full-time/Part-time", 
      salary: "Rs. 12,000 - Rs. 20,000/month",
      description: "Provide excellent customer service, handle cash register, and maintain store appearance.",
      requirements: ["Customer service experience", "Friendly personality", "Ability to lift 25lbs"]
    },
    { 
      id: 6, 
      title: "Cashier", 
      department: "Store Operations", 
      location: "Multiple Locations", 
      type: "Full-time/Part-time", 
      salary: "Rs. 12,000 - Rs. 18,000/month",
      description: "Process customer purchases, handle cash and card transactions, and provide receipts.",
      requirements: ["Cash handling experience", "Attention to detail", "Basic computer skills"]
    },
    { 
      id: 7, 
      title: "Delivery Driver", 
      department: "Delivery", 
      location: "City Wide", 
      type: "Full-time", 
      salary: "Rs. 18,000 - Rs. 30,000/month + Incentives",
      description: "Deliver grocery orders to customers on time, maintain vehicle cleanliness, and provide excellent service.",
      requirements: ["Valid driver's license", "Clean driving record", "Knowledge of local routes"]
    },
    { 
      id: 8, 
      title: "Delivery Person / Rider", 
      department: "Delivery", 
      location: "City Wide", 
      type: "Full-time/Part-time", 
      salary: "Rs. 15,000 - Rs. 25,000/month + Per Delivery",
      description: "Deliver orders via bike/scooter, ensure order accuracy, and maintain delivery equipment.",
      requirements: ["Valid bike license", "Own vehicle preferred", "Smartphone with GPS"]
    },
    { 
      id: 9, 
      title: "Delivery Manager", 
      department: "Delivery", 
      location: "City Wide", 
      type: "Full-time", 
      salary: "Rs. 40,000 - Rs. 60,000/month",
      description: "Manage delivery team, optimize routes, track performance metrics, and ensure timely deliveries.",
      requirements: ["3+ years logistics experience", "Team management skills", "Route planning expertise"]
    },
    { 
      id: 10, 
      title: "Warehouse Manager", 
      department: "Warehouse", 
      location: "Distribution Center", 
      type: "Full-time", 
      salary: "Rs. 45,000 - Rs. 70,000/month",
      description: "Oversee warehouse operations, inventory management, and staff supervision.",
      requirements: ["Warehouse management experience", "Inventory systems knowledge", "Leadership skills"]
    },
    { 
      id: 11, 
      title: "Warehouse Associate", 
      department: "Warehouse", 
      location: "Distribution Center", 
      type: "Full-time", 
      salary: "Rs. 15,000 - Rs. 22,000/month",
      description: "Pick and pack orders, receive shipments, and maintain warehouse organization.",
      requirements: ["Physical stamina", "Attention to detail", "Team player"]
    },
    { 
      id: 12, 
      title: "Stock Clerk", 
      department: "Warehouse", 
      location: "Multiple Locations", 
      type: "Full-time", 
      salary: "Rs. 12,000 - Rs. 18,000/month",
      description: "Stock shelves, rotate inventory, check expiration dates, and maintain backroom organization.",
      requirements: ["Organizational skills", "Ability to lift heavy items", "Basic reading skills"]
    },
    { 
      id: 13, 
      title: "Vegetable Cleaner / Produce Preparer", 
      department: "Quality Control", 
      location: "Multiple Locations", 
      type: "Full-time/Part-time", 
      salary: "Rs. 10,000 - Rs. 15,000/month",
      description: "Clean, sort, and prepare fresh vegetables for display. Remove damaged produce and ensure quality standards.",
      requirements: ["Attention to detail", "Knowledge of fresh produce", "Hygiene standards"]
    },
    { 
      id: 14, 
      title: "Fruit & Vegetable Quality Inspector", 
      department: "Quality Control", 
      location: "Multiple Locations", 
      type: "Full-time", 
      salary: "Rs. 18,000 - Rs. 25,000/month",
      description: "Inspect incoming produce for quality, check freshness, and remove substandard items.",
      requirements: ["Produce knowledge", "Quality control experience", "Detail-oriented"]
    },
    { 
      id: 15, 
      title: "Meat Cutter / Butcher", 
      department: "Quality Control", 
      location: "Multiple Locations", 
      type: "Full-time", 
      salary: "Rs. 20,000 - Rs. 35,000/month",
      description: "Cut, trim, and prepare meat products according to customer specifications and safety standards.",
      requirements: ["Butchering experience", "Food safety knowledge", "Knife skills"]
    },
    { 
      id: 16, 
      title: "Customer Service Representative", 
      department: "Customer Service", 
      location: "Remote/Hybrid", 
      type: "Full-time", 
      salary: "Rs. 15,000 - Rs. 22,000/month",
      description: "Handle customer inquiries, resolve complaints, and process returns/exchanges.",
      requirements: ["Communication skills", "Problem-solving ability", "Patience and empathy"]
    },
    { 
      id: 17, 
      title: "Online Order Packer", 
      department: "Store Operations", 
      location: "Multiple Locations", 
      type: "Full-time/Part-time", 
      salary: "Rs. 12,000 - Rs. 18,000/month",
      description: "Pick and pack online grocery orders, ensure accuracy, and prepare for pickup/delivery.",
      requirements: ["Attention to detail", "Efficiency", "Basic computer skills"]
    },
    { 
      id: 18, 
      title: "Cleaner / Janitorial Staff", 
      department: "Store Operations", 
      location: "Multiple Locations", 
      type: "Full-time/Part-time", 
      salary: "Rs. 10,000 - Rs. 15,000/month",
      description: "Maintain store cleanliness, sanitize surfaces, and ensure hygienic environment.",
      requirements: ["Hygiene awareness", "Physical stamina", "Reliability"]
    }
  ];

  const filteredJobs = selectedDepartment === "all" 
    ? jobs 
    : jobs.filter(job => job.department === selectedDepartment);

  return (
    <div className="mt-16 px-4 max-w-6xl mx-auto py-12">
      <p className="text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:text-indigo-500">Home</Link> / 
        <span className="text-indigo-500"> Careers</span>
      </p>

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Join Our Grocery Family</h1>
        <div className="w-24 h-1 bg-indigo-500 rounded-full mx-auto"></div>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          We're looking for dedicated individuals to help us serve fresh, quality groceries to our community. 
          Join our team and grow with us!
        </p>
      </div>

      {/* Current Openings Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8 text-center">
        <p className="text-green-800 font-medium">
          🎉 We're hiring! {jobs.length}+ positions available across multiple departments
        </p>
      </div>

      {/* Perks Section */}
      <div className="bg-indigo-50 rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Why Work With Us?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800">Flexible Hours</h4>
            <p className="text-sm text-gray-600">Full-time & part-time options</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800">Staff Discount</h4>
            <p className="text-sm text-gray-600">20% off on groceries</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800">Growth Opportunities</h4>
            <p className="text-sm text-gray-600">Career advancement paths</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800">Health Benefits</h4>
            <p className="text-sm text-gray-600">Medical insurance available</p>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h2 className="text-2xl font-semibold text-gray-800">Open Positions</h2>
          <div className="flex gap-2 flex-wrap">
            {departments.map(dept => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded capitalize text-sm transition ${
                  selectedDepartment === dept
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredJobs.map(job => (
            <div key={job.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      {job.type}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                      </svg>
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      {job.location}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{job.description}</p>
                  <div className="mb-2">
                    <p className="text-sm font-semibold text-gray-700">Requirements:</p>
                    <ul className="list-disc list-inside text-sm text-gray-600 ml-2">
                      {job.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-indigo-600 font-semibold mt-2">{job.salary}</p>
                </div>
                <button className="px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition whitespace-nowrap">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredJobs.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No positions available in this category.</p>
          </div>
        )}
      </div>

      {/* Walk-in Interview Section */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold text-orange-800">Walk-in Interviews</h3>
            <p className="text-orange-700">Every Tuesday & Thursday | 10:00 AM - 2:00 PM</p>
            <p className="text-sm text-orange-600 mt-1">Bring your resume and ID proof</p>
          </div>
          <button className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition">
            Get Directions
          </button>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Don't see the right fit?</h3>
        <p className="text-gray-600 mb-4">Send us your resume and we'll keep you in mind for future opportunities.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-indigo-500"
          />
          <button className="px-6 py-2 border-2 border-indigo-500 text-indigo-500 rounded hover:bg-indigo-500 hover:text-white transition">
            Submit Resume
          </button>
        </div>
      </div>
    </div>
  );
};

export default Careers;