import { motion } from 'framer-motion';
import { Heart, Lightbulb, BookOpen, Users, Calendar, Award, Star } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Card from '../components/ui/Card';
import { team } from '../data/team';

export default function About() {
  useDocumentTitle('About Us');

  const milestones = [
    { year: '2022', title: 'Platform Founded', desc: 'Started with a singular vision to make advanced mathematics accessible and engaging.' },
    { year: '2023', title: '1,000+ Active Students', desc: 'Accelerated our curriculum database and registered thousands of online learners.' },
    { year: '2024', title: '500+ Differentiated Sheets', desc: 'Expanded resources, homework sheets, and textbook guidelines for schools.' },
    { year: '2025', title: 'Global Recognition', desc: 'Awarded as a premier math platforms helping students from 50+ countries.' },
  ];

  return (
    <div className="transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-100 dark:bg-blue-900/30 px-4 py-1.5 rounded-full">
              Our Mission
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-6 mb-8">
              Empowering Minds Through <span className="gradient-text">Mathematics</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
              We believe mathematics is the foundation of cognitive logic and structural problem-solving. Math Master Hub was designed to make learning intuitive, personal, and universally accessible for students across the globe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Our Core Pillars</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm font-semibold">
              The fundamental guidelines that drive our software features and curriculum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Accessibility', desc: 'Universal free tier content designed to accommodate diverse socioeconomic backgrounds.', color: 'text-rose-500 bg-rose-500/10' },
              { icon: Lightbulb, title: 'Innovation', desc: 'Employing advanced visualizations, responsive graphs, and adaptive math difficulties.', color: 'text-amber-500 bg-amber-500/10' },
              { icon: BookOpen, title: 'Research-backed', desc: 'Curriculum structured based on cognitive pedagogy and mathematical workflows.', color: 'text-blue-500 bg-blue-500/10' },
              { icon: Users, title: 'Community', desc: 'Fostering feedback networks that bridge the gaps between parents, teachers, and students.', color: 'text-emerald-500 bg-emerald-500/10' },
            ].map((pillar, idx) => (
              <Card key={idx} className="p-8 text-left h-full">
                <div className={`w-12 h-12 rounded-2xl ${pillar.color} flex items-center justify-center mb-6`}>
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{pillar.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{pillar.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Meet Our Experts</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm font-semibold">
              The educators, researchers, and engineers building the future of math tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card key={member.id} className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-6xl mb-6">{member.avatar}</div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{member.name}</h3>
                <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold mb-4">{member.role}</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Our Journey</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm font-semibold">
              Key milestones and achievements along our educational roadmap.
            </p>
          </div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 hidden md:block" />

            <div className="space-y-12 relative">
              {milestones.map((ms, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Left card */}
                  <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                    <Card className={`p-6 max-w-md ${idx % 2 === 1 ? 'md:text-left text-left' : 'text-left'}`}>
                      <span className="inline-block text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full mb-3">
                        {ms.year}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{ms.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{ms.desc}</p>
                    </Card>
                  </div>

                  {/* Dot */}
                  <div className="w-8 h-8 rounded-full bg-blue-500 border-4 border-white dark:border-slate-950 shadow-md relative z-10 hidden md:block" />

                  {/* Right filler space */}
                  <div className="w-full md:w-1/2 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
