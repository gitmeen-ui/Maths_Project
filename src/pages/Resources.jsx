import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, SlidersHorizontal, BookOpen, AlertCircle, FileText, Video, Clipboard } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import SearchBar from '../components/ui/SearchBar';
import Button from '../components/ui/Button';
import { resources, resourceCategories } from '../data/resources';

export default function Resources() {
  useDocumentTitle('Resources');

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const filteredResources = useMemo(() => {
    return resources.filter((res) => {
      const matchesSearch =
        res.title.toLowerCase().includes(search.toLowerCase()) ||
        res.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All Categories' || res.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-300">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
          Learning <span className="gradient-text">Resources</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Enhance your study sessions with textbooks, cheat sheets, geometry formulas, and comprehensive practice guides.
        </p>
      </div>

      {/* Filter panel */}
      <Card className="p-6 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search resources..."
            className="flex-1"
          />

          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full md:w-auto px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
              aria-label="Filter by Category"
            >
              {resourceCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Category Tabs shortcut */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-8 -mx-4 px-4 scrollbar-none">
        {resourceCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer flex-shrink-0 ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-slate-600 dark:text-slate-400 font-semibold text-sm">
          Showing {filteredResources.length} resources
        </p>
      </div>

      {/* Resources Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredResources.map((res) => (
            <motion.div
              layout
              key={res.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-5xl" role="img" aria-label="resource emoji icon">
                      {res.icon}
                    </span>
                    <Badge label={res.fileType} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {res.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    {res.category}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {res.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center gap-4">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {res.fileSize}
                  </span>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex items-center gap-2"
                    onClick={() => alert(`Starting download for: ${res.title}`)}
                  >
                    <Download className="w-4.5 h-4.5" /> Download
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredResources.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 bg-slate-50 dark:bg-slate-900/30 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800"
        >
          <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            No Resources Found
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
            Try adjusting your search query or select another category tab.
          </p>
          <Button onClick={() => { setSearch(''); setSelectedCategory('All Categories'); }}>
            Reset Filters
          </Button>
        </motion.div>
      )}
    </div>
  );
}
