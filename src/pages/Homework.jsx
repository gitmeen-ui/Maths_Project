import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import SearchBar from '../components/ui/SearchBar';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { homework, subjects, statuses } from '../data/homework';

export default function Homework() {
  useDocumentTitle('Homework Assignments');

  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const filteredHomework = useMemo(() => {
    return homework.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchesSubject = selectedSubject === 'All Subjects' || item.subject === selectedSubject;
      const matchesStatus = selectedStatus === 'All Status' || item.status === selectedStatus;

      return matchesSearch && matchesSubject && matchesStatus;
    });
  }, [search, selectedSubject, selectedStatus]);

  const stats = useMemo(() => {
    const total = homework.length;
    const completed = homework.filter((item) => item.status === 'Completed').length;
    const pending = homework.filter((item) => item.status === 'Pending').length;
    const inProgress = homework.filter((item) => item.status === 'In Progress').length;
    const overdue = homework.filter((item) => item.status === 'Overdue').length;

    return { total, completed, pending, inProgress, overdue };
  }, []);

  const getDaysRemainingInfo = (dueDateStr, status) => {
    if (status === 'Completed') return { text: 'Task completed', color: 'text-emerald-500', isOverdue: false };
    
    const today = new Date();
    // Normalize dates to midnight for simple day comparisons
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(dueDateStr);
    dueDate.setHours(0, 0, 0, 0);
    
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) > 1 ? 's' : ''}`, color: 'text-red-500 font-semibold', isOverdue: true };
    } else if (diffDays === 0) {
      return { text: 'Due today!', color: 'text-amber-500 font-semibold', isOverdue: false };
    } else if (diffDays <= 3) {
      return { text: `Due in ${diffDays} day${diffDays > 1 ? 's' : ''}`, color: 'text-amber-500', isOverdue: false };
    } else {
      return { text: `Due in ${diffDays} day${diffDays > 1 ? 's' : ''}`, color: 'text-emerald-500', isOverdue: false };
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-300">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
          Homework <span className="gradient-text">Assignments</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Track pending deadlines, check current progress bars, and submit assignments to your tutors.
        </p>
      </div>

      {/* Summary dashboard stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8 text-center">
        {[
          { label: 'All Tasks', value: stats.total, color: 'text-blue-500' },
          { label: 'Pending', value: stats.pending, color: 'text-slate-500' },
          { label: 'In Progress', value: stats.inProgress, color: 'text-blue-600' },
          { label: 'Completed', value: stats.completed, color: 'text-emerald-500' },
          { label: 'Overdue', value: stats.overdue, color: 'text-red-500 font-bold' },
        ].map((stat, idx) => (
          <Card key={idx} className="py-4 shadow-sm border border-slate-100 dark:border-slate-800">
            <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Filters Card */}
      <Card className="p-6 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search assignments..."
            className="flex-1"
          />

          {/* Subject Dropdown */}
          <div className="relative">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full md:w-auto px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
              aria-label="Filter by Subject"
            >
              {subjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full md:w-auto px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
              aria-label="Filter by Status"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-slate-600 dark:text-slate-400 font-semibold text-sm">
          Showing {filteredHomework.length} assignments
        </p>
      </div>

      {/* Homework Grid */}
      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredHomework.map((item) => {
            const dateInfo = getDaysRemainingInfo(item.dueDate, item.status);
            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="p-6 h-full flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                  <div>
                    {/* Top row */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                        {item.subject}
                      </span>
                      <Badge label={item.status} />
                    </div>

                    {/* Title & priority */}
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{item.title}</h3>
                      {item.priority === 'High' && <Badge label="High" />}
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Progress Bar */}
                    <ProgressBar
                      label="Task Progress"
                      value={item.completedProblems}
                      max={item.totalProblems}
                      size="sm"
                      className="mb-6"
                    />
                  </div>

                  {/* Footer Action Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className={`font-medium ${dateInfo.color}`}>{dateInfo.text}</span>
                    </div>

                    <div>
                      {item.status === 'Pending' && (
                        <Button size="sm" onClick={() => alert(`Starting homework: ${item.title}`)}>
                          Start Homework
                        </Button>
                      )}
                      {item.status === 'In Progress' && (
                        <Button size="sm" onClick={() => alert(`Continuing homework: ${item.title}`)}>
                          Continue
                        </Button>
                      )}
                      {item.status === 'Completed' && (
                        <Button variant="secondary" size="sm" onClick={() => alert(`Reviewing: ${item.title}`)}>
                          Review Submission
                        </Button>
                      )}
                      {item.status === 'Overdue' && (
                        <Button
                          variant="primary"
                          size="sm"
                          className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 shadow-red-500/25 border-none"
                          onClick={() => alert(`Submitting overdue homework: ${item.title}`)}
                        >
                          Submit Now
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredHomework.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 bg-slate-50 dark:bg-slate-900/30 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800"
        >
          <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            No Homework Found
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
            Try adjusting your subject or status filter options.
          </p>
          <Button onClick={() => { setSearch(''); setSelectedSubject('All Subjects'); setSelectedStatus('All Status'); }}>
            Reset Filters
          </Button>
        </motion.div>
      )}
    </div>
  );
}
