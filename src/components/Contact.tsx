import React, { useState } from 'react';
import { Mail, Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Hi Hatman,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`);
    window.location.href = `mailto:hatman@example.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-netflix-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 font-montserrat">
            Let's Build Something Amazing
          </h2>
          <p className="text-netflix-lightgray text-xl font-montserrat">
            Ready to transform your legacy systems? Let's talk.
          </p>
          <div className="w-24 h-1 bg-netflix-red mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-netflix-gray rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center font-montserrat">
              <MessageCircle size={24} className="mr-3 text-netflix-red" />
              Send Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-netflix-lightgray mb-2 font-montserrat">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-netflix-black text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-netflix-red focus:outline-none transition-colors duration-300 font-montserrat"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-netflix-lightgray mb-2 font-montserrat">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-netflix-black text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-netflix-red focus:outline-none transition-colors duration-300 font-montserrat"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-netflix-lightgray mb-2 font-montserrat">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-netflix-black text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-netflix-red focus:outline-none transition-colors duration-300 resize-none font-montserrat"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-netflix-red hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center font-montserrat"
              >
                <Send size={20} className="mr-2" />
                Send Message
              </button>
            </form>
          </div>

          {/* Direct Contact */}
          <div className="space-y-8">
            <div className="bg-netflix-gray rounded-lg p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center font-montserrat">
                <Mail size={24} className="mr-3 text-netflix-red" />
                Direct Contact
              </h3>
              
              <div className="space-y-4">
                <p className="text-netflix-lightgray font-montserrat">
                  Prefer to reach out directly? Feel free to email me or connect on social media.
                </p>
                
                <a
                  href="mailto:hatman@example.com"
                  className="inline-block bg-netflix-red hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 font-montserrat"
                >
                  Email Me Directly
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-netflix-gray to-netflix-gray/80 rounded-lg p-8">
              <h4 className="text-xl font-bold text-white mb-4 font-montserrat">
                What I Can Help With
              </h4>
              <ul className="space-y-2 text-netflix-lightgray font-montserrat">
                <li className="flex items-start">
                  <span className="text-netflix-red mr-2">•</span>
                  Microservices Architecture Design
                </li>
                <li className="flex items-start">
                  <span className="text-netflix-red mr-2">•</span>
                  Legacy System Modernization
                </li>
                <li className="flex items-start">
                  <span className="text-netflix-red mr-2">•</span>
                  Cloud Migration & DevOps
                </li>
                <li className="flex items-start">
                  <span className="text-netflix-red mr-2">•</span>
                  Technical Consulting
                </li>
                <li className="flex items-start">
                  <span className="text-netflix-red mr-2">•</span>
                  Code Reviews & Audits
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;