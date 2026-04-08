// Press.jsx
import { Link } from "react-router-dom";

const Press = () => {
  const pressReleases = [
    {
      id: 1,
      date: "March 15, 2024",
      title: "E-Commerce Platform Raises $10M in Series A Funding",
      category: "Company News",
      excerpt: "The funding round was led by prominent investors who believe in the company's vision to revolutionize online shopping.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400"
    },
    {
      id: 2,
      date: "February 28, 2024",
      title: "Launch of New Mobile App Features",
      category: "Product Launch",
      excerpt: "The latest update brings enhanced user experience, faster checkout, and personalized recommendations.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400"
    },
    {
      id: 3,
      date: "January 10, 2024",
      title: "Company Named 'Best Place to Work'",
      category: "Awards",
      excerpt: "Recognition for outstanding workplace culture and employee satisfaction initiatives.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400"
    },
    {
      id: 4,
      date: "December 5, 2023",
      title: "Expansion into International Markets",
      category: "Expansion",
      excerpt: "The company announces plans to launch operations in three new countries in 2024.",
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=400"
    },
  ];

  const featuredArticles = [
    { id: 1, title: "How AI is Transforming E-Commerce", publication: "TechCrunch", date: "March 10, 2024" },
    { id: 2, title: "The Future of Online Shopping", publication: "Forbes", date: "February 20, 2024" },
    { id: 3, title: "Startup Spotlight: Innovation in Retail", publication: "Business Insider", date: "January 25, 2024" },
  ];

  return (
    <div className="mt-16 px-4 max-w-6xl mx-auto py-12">
      <p className="text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:text-indigo-500">Home</Link> / 
        <span className="text-indigo-500"> Press</span>
      </p>

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Press & News</h1>
        <div className="w-24 h-1 bg-indigo-500 rounded-full mx-auto"></div>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          Latest news, announcements, and media coverage about our company.
        </p>
      </div>

      {/* Media Contact */}
      <div className="bg-indigo-50 rounded-lg p-6 mb-12 text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Media Contact</h3>
        <p className="text-gray-600">For press inquiries, please contact:</p>
        <a href="mailto:press@example.com" className="text-indigo-500 hover:underline">press@example.com</a>
        <p className="text-gray-500 text-sm mt-2">+1 (555) 123-4567</p>
      </div>

      {/* Press Releases */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Press Releases</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {pressReleases.map(pr => (
            <div key={pr.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
              <img src={pr.image} alt={pr.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-indigo-500 font-semibold">{pr.category}</span>
                  <span className="text-xs text-gray-500">{pr.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{pr.title}</h3>
                <p className="text-gray-600 mb-4">{pr.excerpt}</p>
                <button className="text-indigo-500 font-medium hover:underline">Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* In the News */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">In the News</h2>
        <div className="space-y-4">
          {featuredArticles.map(article => (
            <div key={article.id} className="border-b border-gray-200 pb-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{article.title}</h3>
                  <p className="text-sm text-gray-500">{article.publication} • {article.date}</p>
                </div>
                <button className="text-indigo-500 hover:underline text-sm">Read Article →</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Media Kit */}
      <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Media Kit</h3>
        <p className="text-gray-600 mb-4">Download our logos, brand guidelines, and other assets.</p>
        <button className="px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition">
          Download Media Kit
        </button>
      </div>
    </div>
  );
};

export default Press;