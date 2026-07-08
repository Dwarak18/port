import React from 'react';

const Contact = () => {
  const socialLinks = [
    { name: 'Twitter', url: 'https://twitter.com/DRSeenuvass', icon: '🐦' },
    { name: 'GitHub', url: 'https://github.com/Dwarak18', icon: '🐙' },
    { name: 'LinkedIn', url: '#', icon: '💼' },
    { name: 'Discord', url: '#', icon: '🎮' },
    { name: 'Reddit', url: '#', icon: '🤖' },
    { name: 'Gmail', url: 'mailto:', icon: '📧' }
  ];

  return (
    <section className="py-16 px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Connect With Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-cyan-400">
              Get In Touch
            </h3>
            <form className="space-y-4">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded focus:border-cyan-400"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded focus:border-cyan-400"
              />
              <textarea 
                placeholder="Your Message" 
                rows={4}
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded focus:border-cyan-400"
              />
              <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 py-3 rounded font-bold hover:opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6 text-purple-400">
              Find Me Online
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className="flex items-center space-x-3 p-3 bg-gray-800 rounded hover:bg-gray-700 transition-colors"
                >
                  <span className="text-2xl">{link.icon}</span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;