import { motion } from 'motion/react';
import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact Form Data:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const whatsappNumber = '+919876543210';
  const whatsappMessage = 'Hello! I would like to inquire about the classes.';

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <MessageCircle size={20} />
              <span>Get in Touch</span>
            </div>
            <h1 className="text-5xl lg:text-6xl">Contact Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Have questions? We're here to help! Reach out to us anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-32 relative z-10">
            {[
              {
                icon: Phone,
                title: 'Call Us',
                info: '+91 98765 43210',
                subInfo: 'Mon-Sat 9am-12pm',
                href: 'tel:+919876543210',
                color: 'blue'
              },
              {
                icon: Mail,
                title: 'Email Us',
                info: 'rajesh@excellence.edu',
                subInfo: 'We reply within 24 hours',
                href: 'mailto:rajesh@excellence.edu',
                color: 'green'
              },
              {
                icon: MapPin,
                title: 'Visit Us',
                info: '123 Education Street',
                subInfo: 'City, State - 123456',
                href: '#',
                color: 'purple'
              },
              {
                icon: Clock,
                title: 'Teaching Hours',
                info: '9:00 AM - 12:00 PM',
                subInfo: 'Monday to Saturday',
                href: '#',
                color: 'orange'
              }
            ].map((item, index) => (
              <motion.a
                key={item.title}
                href={item.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.2)' }}
                className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 block"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-${item.color}-100 rounded-xl mb-4`}>
                  <item.icon className={`text-${item.color}-600`} size={24} />
                </div>
                <h3 className="text-slate-900 mb-2 font-medium">{item.title}</h3>
                <p className={`text-${item.color}-600 mb-1 font-medium`}>
                  {item.info}
                </p>
                <p className="text-slate-500 text-sm">{item.subInfo}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
            >
              <h2 className="text-3xl text-slate-900 mb-6">Send us a Message</h2>
              
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-100 text-green-700 rounded-xl border border-green-200"
                >
                  ✓ Message sent successfully! We'll get back to you soon.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-slate-900 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-slate-900 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="10-digit number"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-slate-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-slate-900 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select a subject</option>
                    <option value="admission">Admission Inquiry</option>
                    <option value="fees">Fee Structure</option>
                    <option value="schedule">Schedule Information</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-slate-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Write your message here..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Right - Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl text-slate-900 mb-6">Quick Contact</h2>
                <p className="text-slate-600 text-lg mb-8">
                  Prefer instant messaging? Connect with us on WhatsApp for quick responses to your queries.
                </p>

                <motion.a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-white rounded-xl shadow-lg hover:bg-green-700 transition-colors"
                >
                  <MessageCircle size={24} />
                  <div className="text-left">
                    <div className="text-sm">WhatsApp</div>
                    <div className="font-medium">Chat with us instantly</div>
                  </div>
                </motion.a>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl text-slate-900 mb-6">Office Hours</h3>
                <div className="space-y-4">
                  {[
                    { day: 'Monday - Saturday', time: '9:00 AM - 12:00 PM', status: 'Open' },
                    { day: 'Sunday', time: 'Closed', status: 'Closed' }
                  ].map((schedule) => (
                    <div key={schedule.day} className="flex items-center justify-between py-3 border-b border-slate-200 last:border-0">
                      <div>
                        <div className="text-slate-900 font-medium">{schedule.day}</div>
                        <div className="text-slate-600">{schedule.time}</div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        schedule.status === 'Open'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {schedule.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl mb-4">Auto-Reply Service</h3>
                <p className="text-blue-100 mb-6">
                  Send us a WhatsApp message and get an instant auto-reply with basic information. Our team will respond personally within 2 hours during working hours.
                </p>
                <div className="space-y-2 text-blue-100">
                  <div>✓ Instant acknowledgment</div>
                  <div>✓ Class timings & fee info</div>
                  <div>✓ Personal response in 2 hours</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl text-slate-900 mb-4">Find Us</h3>
                <div className="aspect-video bg-slate-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="text-slate-400 mx-auto mb-2" size={48} />
                    <p className="text-slate-600">Map Location</p>
                  </div>
                </div>
                <p className="text-slate-600 mt-4">
                  123 Education Street<br />
                  City, State - 123456<br />
                  India
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
