import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, TrendingUp, Flame, Lock, Trophy, Award, Clock } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';

export default function Progress() {
  useDocumentTitle('Student Progress');

  const weeklyData = [
    { week: 'Week 1', score: 72 },
    { week: 'Week 2', score: 78 },
    { week: 'Week 3', score: 75 },
    { week: 'Week 4', score: 82 },
    { week: 'Week 5', score: 88 },
    { week: 'Week 6', score: 85 },
    { week: 'Week 7', score: 92 },
  ];

  const subjectData = [
    { subject: 'Algebra', score: 85 },
    { subject: 'Geometry', score: 92 },
    { subject: 'Arithmetic', score: 78 },
    { subject: 'Fractions', score: 88 },
    { subject: 'Statistics', score: 72 },
  ];

  const topics = [
    { title: 'Algebra & Equations', value: 85 },
    { title: 'Geometry & Shapes', value: 92 },
    { title: 'Arithmetic Operations', value: 78 },
    { title: 'Fractions & Ratios', value: 88 },
    { title: 'Data & Statistics', value: 72 },
    { title: 'Trigonometry Basics', value: 45 },
  ];

  const achievements = [
    { emoji: '🎯', title: 'First Steps', desc: 'Complete your first worksheet', status: 'earned' },
    { emoji: '⚡', title: 'Speed Demon', desc: 'Finish in under 5 minutes', status: 'earned' },
    { emoji: '🏆', title: 'Perfect Score', desc: 'Score 100% on any worksheet', status: 'earned' },
    { emoji: '🔥', title: '7-Day Streak', desc: 'Practice 7 days in a row', status: 'earned' },
    { emoji: '🎓', title: 'Topic Master', desc: 'Complete all sheets in a topic', status: 'locked' },
    { emoji: '🌟', title: 'Math Explorer', desc: 'Try worksheets from 5 topics', status: 'locked' },
  ];

  const activities = [
    { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10', title: 'Completed Fraction Addition Practice', time: '2 hours ago', meta: 'Score: 95%' },
    { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10', title: 'Finished Geometry: Area of Triangles', time: '5 hours ago', meta: 'Score: 88%' },
    { icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10', title: 'Started Algebra: Solving for X', time: '1 day ago', meta: 'In Progress' },
    { icon: Award, color: 'text-purple-500', bg: 'bg-purple-500/10', title: 'Earned "Speed Demon" badge', time: '2 days ago', meta: 'Unlocked' },
    { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10', title: 'Completed Multiplication Speed Drill', time: '3 days ago', meta: 'Score: 100%' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-300">
      {/* Header */}
      <div className="mb-12 text-center lg:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
          Student <span className="gradient-text">Progress Dashboard</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Track your statistics, performance charts, learning streaks, and custom achievement badges.
        </p>
      </div>

      {/* Overview stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { icon: BookOpen, val: '22', lbl: 'Total Worksheets', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
          { icon: CheckCircle, val: '15', lbl: 'Completed Items', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
          { icon: TrendingUp, val: '87%', lbl: 'Average Score', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
          { icon: Flame, val: '12 Days', lbl: 'Practice Streak', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
        ].map((stat, idx) => (
          <Card key={idx} className="p-6 flex items-center gap-6">
            <div className={`w-14 h-14 rounded-2xl ${stat.color} flex items-center justify-center`}>
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{stat.val}</p>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.lbl}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Line Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Weekly Progress Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.3} />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} domain={[50, 100]} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Bar Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Performance by Subject</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.3} />
                <XAxis dataKey="subject" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                <Bar dataKey="score" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Progress by Topic */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <Card className="lg:col-span-2 p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Subject Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topics.map((t, idx) => (
              <ProgressBar key={idx} label={t.title} value={t.value} max={100} size="md" />
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Recent Activity Feed</h3>
          <div className="space-y-6">
            {activities.map((act, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className={`w-10 h-10 rounded-xl ${act.bg} ${act.color} flex items-center justify-center flex-shrink-0`}>
                  <act.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{act.title}</h4>
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <span>{act.time}</span>
                    <span className="font-semibold text-blue-500">{act.meta}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Achievements Badges */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="w-6 h-6 text-amber-500" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Achievements & Badges</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className={`relative p-4 rounded-2xl border text-center transition-all duration-300 ${
                ach.status === 'earned'
                  ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 shadow-sm'
                  : 'bg-slate-100/50 dark:bg-slate-900/30 border-dashed border-slate-200 dark:border-slate-800 opacity-60'
              }`}
            >
              {ach.status === 'locked' && (
                <div className="absolute top-2 right-2 text-slate-400 dark:text-slate-600">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              )}
              <div className="text-4xl mb-3">{ach.emoji}</div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{ach.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{ach.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
