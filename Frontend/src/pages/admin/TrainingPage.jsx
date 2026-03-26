import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Award, ChevronRight, Play, CheckCircle } from 'lucide-react';
import { Card, Badge, ProgressBar, Button } from '@/components/ui';
import { trainingModules } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const levelColors = { Beginner: 'success', Intermediate: 'info', Advanced: 'warning' };

export default function TrainingPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Driver Training</h1>
          <p className="text-text-secondary text-sm mt-1">Eco-driving courses and certifications</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass-card rounded-xl px-4 py-2 text-center">
            <p className="text-lg font-bold text-primary">3/6</p>
            <p className="text-[10px] text-text-secondary">Completed</p>
          </div>
          <div className="glass-card rounded-xl px-4 py-2 text-center">
            <p className="text-lg font-bold text-secondary">12h</p>
            <p className="text-[10px] text-text-secondary">Total Time</p>
          </div>
        </div>
      </motion.div>

      {/* Overall Progress */}
      <motion.div variants={item}>
        <Card className="border-l-4 border-primary">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Overall Progress</h3>
            </div>
            <span className="text-sm text-primary font-semibold">48%</span>
          </div>
          <ProgressBar value={48} color="primary" size="lg" showLabel={false} />
          <p className="text-xs text-text-secondary mt-2">Complete all modules to earn your Eco-Driver Certification 🏆</p>
        </Card>
      </motion.div>

      {/* Training Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {trainingModules.map((module, i) => (
          <motion.div key={module.id} variants={item} whileHover={{ y: -4 }}>
            <Card className="h-full flex flex-col group cursor-pointer">
              {/* Icon & Level */}
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{module.icon}</div>
                <Badge variant={levelColors[module.level]}>{module.level}</Badge>
              </div>

              {/* Title & Description */}
              <h3 className="font-semibold text-base mb-2">{module.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed flex-1">{module.description}</p>

              {/* Meta */}
              <div className="flex items-center gap-4 mt-4 mb-4 text-xs text-text-secondary">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {module.duration}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" /> {module.lessons} lessons
                </span>
              </div>

              {/* Progress */}
              <ProgressBar
                value={module.progress}
                color={module.progress === 100 ? 'success' : 'primary'}
                size="sm"
              />

              {/* Action */}
              <div className="mt-4 pt-4 border-t border-dark-border/20">
                {module.progress === 100 ? (
                  <div className="flex items-center gap-2 text-success text-sm">
                    <CheckCircle className="h-4 w-4" />
                    <span className="font-medium">Completed</span>
                  </div>
                ) : module.progress > 0 ? (
                  <Button variant="outline" size="sm" className="w-full group/btn">
                    Continue Learning
                    <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                ) : (
                  <Button variant="primary" size="sm" className="w-full group/btn">
                    <Play className="h-4 w-4" />
                    Start Course
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
