import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, SlidersHorizontal, BookOpen, AlertCircle } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SearchBar from '../components/ui/SearchBar';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { worksheets, grades, topics, difficulties } from '../data/worksheets';

export default function Worksheets() {
  useDocumentTitle('Differentiated Worksheets');

  const [search, setSearch] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('All Grades');
  const [selectedTopic, setSelectedTopic] = useState('All Topics');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All Levels');

  const filteredWorksheets = useMemo(() => {
    return worksheets.filter((ws) => {
      const matchesSearch =
        ws.title.toLowerCase().includes(search.toLowerCase()) ||
        ws.description.toLowerCase().includes(search.toLowerCase()) ||
        ws.topic.toLowerCase().includes(search.toLowerCase());

      const matchesGrade = selectedGrade === 'All Grades' || ws.grade === selectedGrade;
      const matchesTopic = selectedTopic === 'All Topics' || ws.topic === selectedTopic;
      const matchesDifficulty =
        selectedDifficulty === 'All Levels' ||
        ws.difficulty === selectedDifficulty ||
        (selectedDifficulty === 'Easy' && ws.difficulty === 'Easy') ||
        (selectedDifficulty === 'Medium' && ws.difficulty === 'Medium') ||
        (selectedDifficulty === 'Hard' && ws.difficulty === 'Hard');

      return matchesSearch && matchesGrade && matchesTopic && matchesDifficulty;
    });
  }, [search, selectedGrade, selectedTopic, selectedDifficulty]);

  const clearFilters = () => {
    setSearch('');
    setSelectedGrade('All Grades');
    setSelectedTopic('All Topics');
    setSelectedDifficulty('All Levels');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-300">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
          Differentiated <span className="gradient-text">Worksheets</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Unlock your mathematical potential with curriculum-aligned worksheets. Filter by grade, topic, or level.
        </p>
      </div>

      {/* Filter panel */}
      <Card className="p-6 mb-8 shadow-sm">
        <div className="flex items-center gap-2 mb-6 font-bold text-slate-900 dark:text-white">
          <SlidersHorizontal className="w-5 h-5 text-blue-500" />
          <span>Filter Worksheets</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search worksheets..."
            className="md:col-span-1"
          />

          {/* Grade Selector */}
          <div className="relative">
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
              aria-label="Filter by Grade"
            >
              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
          </div>

          {/* Topic Selector */}
          <div className="relative">
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
              aria-label="Filter by Topic"
            >
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Selector */}
          <div className="relative">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
              aria-label="Filter by Difficulty"
            >
              {difficulties.map((diff) => (
                <option key={diff} value={diff}>
                  {diff}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear filters shortcut */}
        {(search || selectedGrade !== 'All Grades' || selectedTopic !== 'All Topics' || selectedDifficulty !== 'All Levels') && (
          <div className="flex justify-end mt-4">
            <button
              onClick={clearFilters}
              className="text-sm font-semibold text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </Card>

      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-slate-600 dark:text-slate-400 font-semibold text-sm">
          Showing {filteredWorksheets.length} of {worksheets.length} worksheets
        </p>
      </div>

      {/* Worksheets Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredWorksheets.map((ws) => (
            <motion.div
              layout
              key={ws.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-5xl" role="img" aria-label="emoji icon">
                      {ws.image}
                    </span>
                    <Badge label={ws.difficulty} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {ws.title}
                  </h3>
                  <div className="flex gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-4">
                    <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">{ws.grade}</span>
                    <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">{ws.topic}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {ws.description}
                  </p>
                </div>
                <Button
                  variant="secondary"
                  className="w-full text-sm py-2 flex items-center justify-center gap-2"
                  onClick={() => alert(`Downloading: ${ws.title}.pdf`)}
                >
                  <Download className="w-4 h-4" /> Download PDF
                </Button>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredWorksheets.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 bg-slate-50 dark:bg-slate-900/30 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800"
        >
          <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            No Worksheets Found
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
            Try adjusting your search query or reset your filters.
          </p>
          <Button onClick={clearFilters}>Reset Filters</Button>
        </motion.div>
      )}
    </div>
  );
}
