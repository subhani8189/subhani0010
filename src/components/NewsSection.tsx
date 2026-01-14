import React from 'react';

const NewsSection = () => {
  const news = [
    {
      title: "New Research Center Opening",
      date: "March 15, 2024",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "City University announces the opening of its state-of-the-art research facility..."
    },
    {
      title: "International Conference 2024",
      date: "March 10, 2024",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Join us for the annual international conference on emerging technologies..."
    },
    {
      title: "Student Achievement Awards",
      date: "March 5, 2024",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Celebrating excellence: Our students receive prestigious awards..."
    }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Latest News</h2>
      <div className="space-y-6">
        {news.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="md:flex">
              <div className="md:flex-shrink-0">
                <img className="h-48 w-full md:w-48 object-cover" src={item.image} alt={item.title} />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium">
                  Read More →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;