import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layers, TrendingUp, ClipboardList, BookOpen, Award, Smartphone } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { worksheets } from '../data/worksheets';
import { testimonials } from '../data/testimonials';

// Custom counter component for stats
function Counter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Parse the value to find numeric part and suffixes
  const numericPart = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = numericPart;
    if (start === end) return;
    
    // total duration of effect in ms
    const totalMiliseconds = duration * 1000;
    // increment interval
    const stepTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / stepTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [isInView, numericPart, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Home() {
  useDocumentTitle('Home');

  const popularWorksheets = worksheets.slice(0, 6);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const mathSymbols = [
    { symbol: '∑', top: '15%', left: '10%', delay: 0 },
    { symbol: 'π', top: '25%', left: '80%', delay: 1.5 },
    { symbol: '√', top: '70%', left: '15%', delay: 0.8 },
    { symbol: '∞', top: '65%', left: '85%', delay: 2.2 },
    { symbol: '÷', top: '40%', left: '75%', delay: 1 },
    { symbol: '×', top: '50%', left: '20%', delay: 1.8 },
    { symbol: '∫', top: '80%', left: '50%', delay: 0.5 },
    { symbol: 'Δ', top: '10%', left: '60%', delay: 2.5 },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 dark:from-slate-900 dark:via-purple-950 dark:to-indigo-950 text-white py-20 px-4">
        {/* Floating math symbols background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 select-none">
          {mathSymbols.map((item, idx) => (
            <motion.div
              key={idx}
              className="absolute text-5xl md:text-7xl font-bold font-mono"
              style={{ top: item.top, left: item.left }}
              animate={{
                y: [0, -20, 10, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 6 + idx % 3,
                repeat: Infinity,
                delay: item.delay,
                ease: "easeInOut"
              }}
            >
              {item.symbol}
            </motion.div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-left"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white font-medium text-sm backdrop-blur-md">
              ⚡ Differentiated Math Platform
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
              Master Mathematics, <br />
              <span className="bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">One Step at a Time</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100/90 max-w-lg leading-relaxed">
              Differentiated worksheets, interactive progress tracking, and curated learning resources tailored for students, teachers, and parents.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/worksheets">
                <Button size="lg" className="w-full sm:w-auto">Explore Worksheets</Button>
              </Link>
              <Link to="/progress">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white/10 dark:hover:bg-white/10">
                  Track Progress
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="w-96 h-96 rounded-full bg-gradient-to-tr from-blue-400 to-purple-400 opacity-20 blur-3xl absolute top-10" />
            <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl w-full max-w-md animate-float">
              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-lg">💡 Student Progress</span>
                <span className="text-xs bg-purple-500 px-2.5 py-1 rounded-full font-semibold">Active</span>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span>Algebra Basics</span>
                    <span>85% Completed</span>
                  </div>
                  <div className="w-full bg-white/25 rounded-full h-3">
                    <div className="bg-gradient-to-r from-blue-300 to-purple-300 h-3 rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span>Fractions & Decimals</span>
                    <span>60% Completed</span>
                  </div>
                  <div className="w-full bg-white/25 rounded-full h-3">
                    <div className="bg-gradient-to-r from-blue-300 to-purple-300 h-3 rounded-full" style={{ width: '60%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span>Geometry & Area</span>
                    <span>92% Completed</span>
                  </div>
                  <div className="w-full bg-white/25 rounded-full h-3">
                    <div className="bg-gradient-to-r from-blue-300 to-purple-300 h-3 rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>
              </div>
              <div className="mt-8 flex gap-4 justify-between items-center text-xs text-blue-200">
                <span>🔥 12-Day Practice Streak</span>
                <span>🏆 4 Badges Earned</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Why Choose <span className="gradient-text">Math Master Hub</span>?
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              We offer a personalized educational environment engineered for academic success.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Layers, color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400', title: 'Differentiated Learning', desc: 'Find worksheets sorted by grade, topic, and difficulty to match your exact skill levels.' },
              { icon: TrendingUp, color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400', title: 'Progress Tracking', desc: 'Visualize academic growth using custom metrics, activity dashboards, and performance charts.' },
              { icon: ClipboardList, color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400', title: 'Homework Management', desc: 'Track pending and completed home tasks with color-coded status badges and due dates.' },
              { icon: BookOpen, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400', title: 'Rich Resources', desc: 'Download hand-picked math textbooks, formulas, speed guides, and structured mock papers.' },
              { icon: Award, color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400', title: 'Expert Content', desc: 'Access resources curated by seasoned math professors following standard educational curriculums.' },
              { icon: Smartphone, color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400', title: 'Mobile Friendly', desc: 'Interact with charts, filters, and downloads seamlessly across desktops, tablets, and mobile devices.' },
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="h-full p-8 text-left transition-all duration-300">
                  <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center mb-6`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { val: '10,000+', lbl: 'Active Students' },
              { val: '500+', lbl: 'Differentiated Worksheets' },
              { val: '50+', lbl: 'Math Topics Covered' },
              { val: '98%', lbl: 'Satisfaction Rate' },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <p className="text-3xl sm:text-5xl font-black tracking-tight">
                  <Counter value={stat.val} />
                </p>
                <p className="text-sm sm:text-base font-semibold text-blue-100">{stat.lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Worksheets Preview */}
      <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Popular Math Worksheets</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Browse some of our popular teacher-approved curriculum sheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {popularWorksheets.map((ws) => (
              <Card key={ws.id} className="p-6 text-left flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-4xl" role="img" aria-label="worksheet emoji">{ws.image}</span>
                    <Badge label={ws.difficulty} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{ws.title}</h3>
                  <div className="flex gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4">
                    <span>{ws.grade}</span>
                    <span>•</span>
                    <span>{ws.topic}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">{ws.description}</p>
                </div>
                <Link to="/worksheets" className="w-full">
                  <Button variant="secondary" className="w-full text-sm py-2">Try Worksheet</Button>
                </Link>
              </Card>
            ))}
          </div>

          <Link to="/worksheets">
            <Button size="lg">View All Worksheets</Button>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold">What Our Community Says</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Real stories from students, tutors, and teachers using our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <Card key={t.id} glass className="p-8 text-left border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl">{t.avatar}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{t.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{t.role}</p>
                  </div>
                </div>
                <div className="text-amber-400 mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm italic leading-relaxed">
                  "{t.quote}"
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white text-center relative">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6">Ready to Transform Math Learning?</h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-xl mx-auto mb-8 leading-relaxed">
            Get unlimited access to structured resources, customized worksheets, and full analytics dashboards today.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-700 hover:bg-slate-100 shadow-xl border-none">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
