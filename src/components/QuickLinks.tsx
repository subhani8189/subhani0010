import React from 'react';
import { ExternalLink } from 'lucide-react';

const QuickLinks = () => {
  const links = [
    { title: "Student Portal", url: "#" },
    { title: "Library Resources", url: "#" },
    { title: "Academic Calendar", url: "#" },
    { title: "Course Catalog", url: "#" },
    { title: "Campus Map", url: "#" },
    { title: "Career Services", url: "#" }
  ];

  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">Quick Links</h2>
      <div className="space-y-3">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            className="flex items-center justify-between p-3 bg-white rounded hover:bg-gray-100 transition-colors"
          >
            <span>{link.title}</span>
            <ExternalLink size={16} className="text-gray-400" />
          </a>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;