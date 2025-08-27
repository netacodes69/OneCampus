import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  FileText,
  Users,
  Star,
  ShoppingBag,
  Coins,
  Search,
  Megaphone,
  ChevronDown,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle,
  Building2,
  MessageSquare,
  HandHeart,
  BookOpen,
  Shield,
  Zap,
  Award,
  Heart,
} from "lucide-react";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);

  // Mock navigate function
  const navigate = (path) => {
    console.log(`Navigating to: ${path}`);
  };

  useEffect(() => {
    setIsVisible(true);
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % 3);
    }, 4000);
    const featureInterval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3000);
    return () => {
      clearInterval(testimonialInterval);
      clearInterval(featureInterval);
    };
  }, []);

  const features = [
    {
      icon: Megaphone,
      title: "Complaint & Feedback System",
      desc: "Voice your concerns and get real solutions. From hostel issues to academic problems, we ensure every complaint reaches the right authority.",
      bgGradient: "from-red-50 to-red-100",
      iconBg: "bg-red-500",
      iconColor: "text-white",
      link: "/complaints",
      stats: "2,400+ issues resolved",
      benefits: ["Anonymous reporting", "Direct to authorities", "Track progress", "Quick resolution"],
    },
    {
      icon: ShoppingBag,
      title: "Campus Marketplace",
      desc: "Buy, sell, and trade with fellow students safely. From textbooks to electronics, find everything you need within your college community.",
      bgGradient: "from-blue-50 to-blue-100",
      iconBg: "bg-blue-500",
      iconColor: "text-white",
      link: "/marketplace",
      stats: "15,000+ items traded",
      benefits: ["Student-verified sellers", "Secure payments", "Local pickup", "Fair pricing"],
    },
    {
      icon: Search,
      title: "Lost & Found Hub",
      desc: "Never lose hope of finding your belongings. Our smart matching system connects lost items with their rightful owners quickly and efficiently.",
      bgGradient: "from-amber-50 to-amber-100",
      iconBg: "bg-amber-500",
      iconColor: "text-white",
      link: "/lostfound",
      stats: "3,200+ items recovered",
      benefits: ["Smart matching", "Photo recognition", "Campus-wide search", "Quick alerts"],
    },
    {
      icon: HandHeart,
      title: "Cash to Kind Support",
      desc: "Help fellow students in need or seek assistance yourself. Building a supportive community where everyone looks out for each other.",
      bgGradient: "from-green-50 to-green-100",
      iconBg: "bg-green-500",
      iconColor: "text-white",
      link: "/cashtokind",
      stats: "800+ students helped",
      benefits: ["Peer support", "Emergency help", "Community fund", "Anonymous giving"],
    },
  ];

  const testimonials = [
    {
      quote: "Finally, a platform where our complaints actually matter! My hostel WiFi issue was fixed within 3 days after months of offline complaints going nowhere.",
      name: "Priya Sharma",
      course: "B.Tech CSE, 3rd Year",
      college: "IIIT Hyderabad",
      rating: 5,
      issue: "Infrastructure",
    },
    {
      quote: "Sold my semester books for fair prices and bought next sem books at 40% discount. This marketplace is a game-changer for students on budget!",
      name: "Aman Verma",
      course: "B.Tech ECE, 2nd Year", 
      college: "IIIT Delhi",
      rating: 5,
      issue: "Marketplace",
    },
    {
      quote: "Lost my expensive calculator during exams. Found it within 24 hours through the lost & found system. Saved my semester and my wallet!",
      name: "Sneha Patel",
      course: "B.Tech IT, 1st Year",
      college: "IIIT Bangalore",
      rating: 5,
      issue: "Lost & Found",
    },
  ];

  const stats = [
    {
      icon: CheckCircle,
      num: "4,200+",
      label: "Problems Solved",
      sublabel: "Across 50+ colleges",
      bg: "from-green-500 to-green-600",
      trend: "This month: +340",
    },
    {
      icon: Users,
      num: "12,000+",
      label: "Active Students",
      sublabel: "Growing daily",
      bg: "from-blue-500 to-blue-600", 
      trend: "This week: +85",
    },
    {
      icon: Building2,
      num: "50+",
      label: "Partner Colleges",
      sublabel: "Pan-India network",
      bg: "from-purple-500 to-purple-600",
      trend: "New: 5 colleges",
    },
  ];

  const problemsSolved = [
    { issue: "Hostel Problems", count: "1,200+", icon: Building2 },
    { issue: "Academic Issues", count: "800+", icon: BookOpen },
    { issue: "Food & Mess", count: "600+", icon: Heart },
    { issue: "Infrastructure", count: "900+", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header/Navigation Hint */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-600">
            🎓 <strong>For Students, By Students</strong> - Making College Life Better, One Solution at a Time
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative px-4 py-16 sm:py-24 overflow-x-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='7' cy='7' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className={`max-w-6xl mx-auto text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full px-6 py-2 mb-8 text-sm font-medium shadow-lg">
            <Shield className="w-4 h-4" />
            <span>Trusted by 12,000+ Students Across India</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-gray-800">Solving</span>{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              College Problems
            </span>
            <br />
            <span className="text-gray-800">Together</span> 🎓
          </h1>
          
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            From hostel complaints to finding lost items, from buying textbooks to helping classmates - 
            we're building India's largest student support network.
          </p>

          {/* Quick Problem Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {["Complaints & Feedback", "Student Marketplace", "Lost & Found", "Peer Support"].map((item, idx) => (
              <span key={idx} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700 shadow-sm">
                {item}
              </span>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate("/login")}
              className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-xl shadow-blue-500/25 inline-flex items-center gap-3"
            >
              Start Solving Problems
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="text-sm text-gray-600 flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{i}</span>
                  </div>
                ))}
              </div>
              <span>Join 12,000+ students</span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </div>
      </section>

      {/* Problem Categories Grid */}
      <section className="px-4 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Every Student Problem Has a Solution
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether it's a complaint about facilities, need to buy/sell items, lost belongings, or financial help - we've got you covered.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigate(item.link)}
                className={`group cursor-pointer bg-gradient-to-br ${item.bgGradient} rounded-2xl p-8 border-2 border-transparent hover:border-gray-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${activeFeature === idx ? 'ring-2 ring-blue-500 shadow-lg' : ''}`}
              >
                <div className="flex items-start gap-6">
                  <div className={`${item.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className={`w-8 h-8 ${item.iconColor}`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">{item.desc}</p>
                    
                    <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 mb-4">
                      <TrendingUp className="w-4 h-4" />
                      {item.stats}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {item.benefits.map((benefit, bidx) => (
                        <div key={bidx} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex items-center justify-between">
                  <button className="text-blue-600 font-semibold group-hover:text-blue-800 transition-colors flex items-center gap-2">
                    Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <div className="text-xs text-gray-500 bg-white/50 rounded-full px-3 py-1">
                    Available Now
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problems We've Solved */}
      <section className="px-4 py-16 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Problems We've Already Solved</h2>
            <p className="text-lg text-gray-600">Real impact across different areas of college life</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {problemsSolved.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.count}</h3>
                <p className="text-gray-600 font-medium">{item.issue}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-16 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((item, idx) => (
            <div key={idx} className="group">
              <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`bg-gradient-to-br ${item.bg} w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-4xl font-black text-gray-900 mb-2">
                  {item.num}
                </h3>
                <p className="text-gray-700 font-semibold text-lg mb-1">{item.label}</p>
                <p className="text-gray-500 text-sm mb-3">{item.sublabel}</p>
                
                <div className="inline-flex items-center gap-1 text-green-600 text-sm font-medium bg-green-50 rounded-full px-3 py-1">
                  <TrendingUp className="w-3 h-3" />
                  {item.trend}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="px-4 py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Real Stories from Real Students</h2>
          <p className="text-lg text-gray-600 mb-12">See how we're making a difference in students' lives every day</p>
          
          <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-200 min-h-[300px]">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className={`absolute inset-8 flex flex-col justify-center transition-all duration-500 ${
                  idx === currentTestimonial 
                    ? 'opacity-100 translate-x-0' 
                    : idx < currentTestimonial 
                      ? 'opacity-0 -translate-x-full' 
                      : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-xl text-gray-700 italic mb-6 leading-relaxed max-w-3xl mx-auto">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="text-center">
                  <h4 className="text-gray-900 font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.course}</p>
                  <p className="text-gray-500 text-sm">{testimonial.college}</p>
                  <div className="inline-flex items-center gap-2 mt-2 text-sm bg-blue-50 text-blue-700 rounded-full px-3 py-1">
                    <CheckCircle className="w-4 h-4" />
                    {testimonial.issue} Success
                  </div>
                </div>
              </div>
            ))}
            
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentTestimonial ? 'bg-blue-500 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Your College Problems End Here
          </h2>
          
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of students who are already solving their college problems faster and better. 
            Your voice matters, your issues will be heard.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center gap-3"
            >
              Start Solving Problems Now
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <div className="text-blue-200">
              <p className="text-sm">✅ Free to join ✅ Instant access ✅ Real solutions</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
            <div>📢 <strong>File Complaints</strong><br/>Get heard instantly</div>
            <div>🛒 <strong>Trade Safely</strong><br/>With verified students</div>
            <div>🔍 <strong>Find Lost Items</strong><br/>Smart matching system</div>
            <div>🤝 <strong>Help Each Other</strong><br/>Build community</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-white mb-2">IIITians Connect</h3>
            <p className="text-gray-400">Making College Life Better, One Solution at a Time</p>
          </div>
          
          <div className="flex justify-center gap-8 mb-6 text-sm">
            <span>🏫 50+ Partner Colleges</span>
            <span>👨‍🎓 12,000+ Active Students</span>
            <span>✅ 4,200+ Problems Solved</span>
          </div>
          
          <p className="text-gray-500 text-sm">
            Made with ❤️ by students, for students across India
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;