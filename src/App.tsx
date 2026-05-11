/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { RefreshCw, Info } from 'lucide-react';

// --- DATA STRUCTURES ---
type Section = 'A' | 'B' | 'C';
type CO = 'CO1' | 'CO2' | 'CO3' | 'CO5';

interface Question {
  id: string;
  section: Section;
  co: CO;
  maxMarks: number;
  label: string;
  isOr?: boolean;
}

const QUESTIONS: Question[] = [
  // Section A
  { id: 'Q1', section: 'A', co: 'CO1', maxMarks: 2, label: 'Define data-driven decision making' },
  { id: 'Q2', section: 'A', co: 'CO2', maxMarks: 2, label: 'Illustrate prescriptive statistics' },
  { id: 'Q3', section: 'A', co: 'CO3', maxMarks: 2, label: 'Explain supervised learning' },
  { id: 'Q4', section: 'A', co: 'CO5', maxMarks: 2, label: 'Define evaluation metrics in Machine Learning' },
  { id: 'Q5', section: 'A', co: 'CO3', maxMarks: 2, label: 'Define deep learning' },
  // Section B
  { id: 'Q6', section: 'B', co: 'CO1', maxMarks: 5, label: 'Primary components of Data Science and how they interact' },
  { id: 'Q7', section: 'B', co: 'CO2', maxMarks: 5, label: 'Concept of hypothesis testing and major steps' },
  { id: 'Q8', section: 'B', co: 'CO3', maxMarks: 5, label: 'Differentiate between classification and prediction' },
  { id: 'Q9', section: 'B', co: 'CO5', maxMarks: 5, label: 'Clustering techniques and their importance' },
  // Section C
  { id: 'Q10', section: 'C', co: 'CO1', maxMarks: 10, label: 'Over-determined systems of linear equations; pseudo-inverse for least-squares' },
  { id: 'Q11', section: 'C', co: 'CO2', maxMarks: 10, label: 'Exploratory Data Analysis (EDA) and visualization techniques' },
  { id: 'Q12', section: 'C', co: 'CO3', maxMarks: 10, label: 'Major applications of Machine Learning in real-world systems', isOr: true },
  { id: 'Q13', section: 'C', co: 'CO3', maxMarks: 10, label: 'Classification vs prediction in ML; algorithms and application domains', isOr: true },
];

const CO_COLORS: Record<CO, { bg: string; text: string }> = {
  CO1: { bg: 'bg-blue-500', text: 'text-blue-500' },
  CO2: { bg: 'bg-green-500', text: 'text-green-500' },
  CO3: { bg: 'bg-purple-500', text: 'text-purple-500' },
  CO5: { bg: 'bg-orange-500', text: 'text-orange-500' },
};

export default function App() {
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [selectedOrQueue, setSelectedOrQueue] = useState<'Q12' | 'Q13'>('Q12');

  const handleMarkChange = (id: string, value: string, max: number) => {
    if (value === '') {
      setMarks(prev => ({ ...prev, [id]: value }));
      return;
    }
    const num = parseFloat(value);
    if (isNaN(num) || num < 0) return;
    if (num > max) return;
    
    // Allows decimal inputs like '2.' or '2.5'
    setMarks(prev => ({ ...prev, [id]: value }));
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear all calculations?')) {
      setMarks({});
      setSelectedOrQueue('Q12');
    }
  };

  const currentQuestions = useMemo(() => {
    return QUESTIONS.filter(q => !q.isOr || q.id === selectedOrQueue);
  }, [selectedOrQueue]);

  const stats = useMemo(() => {
    const s = {
      sections: {
        A: { obtained: 0, max: 0 },
        B: { obtained: 0, max: 0 },
        C: { obtained: 0, max: 0 },
      },
      cos: {
        CO1: { obtained: 0, max: 0 },
        CO2: { obtained: 0, max: 0 },
        CO3: { obtained: 0, max: 0 },
        CO5: { obtained: 0, max: 0 },
      },
      total: { obtained: 0, max: 0 },
    };

    currentQuestions.forEach(q => {
      const val = parseFloat(marks[q.id]) || 0;

      s.sections[q.section].max += q.maxMarks;
      s.sections[q.section].obtained += val;

      s.cos[q.co].max += q.maxMarks;
      s.cos[q.co].obtained += val;

      s.total.max += q.maxMarks;
      s.total.obtained += val;
    });

    return s;
  }, [marks, currentQuestions]);

  const renderSection = (sectionId: Section, title: string, subtitle: string) => {
    const sectionQuestions = QUESTIONS.filter(q => q.section === sectionId);

    return (
      <div className="bg-white border-2 border-slate-200 p-4 flex flex-col">
        <h2 className="text-xs font-black uppercase text-slate-400 mb-3 tracking-tighter border-b pb-1">
          {title} <span className="font-medium tracking-normal lowercase italic text-slate-400 opacity-80 pl-1">({subtitle})</span>
        </h2>

        <div className="space-y-3 flex-1 flex flex-col">
          {sectionId === 'C' && (
            <div className="p-3 bg-slate-100 border-l-4 border-indigo-400 rounded-r mb-2">
              <span className="text-[9px] font-black bg-indigo-500 text-white px-1.5 py-0.5 rounded mb-2 inline-block uppercase">
                Elective Choice
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOrQueue('Q12');
                    setMarks(prev => ({ ...prev, Q13: '' }));
                  }}
                  className={`flex-1 py-1.5 px-2 text-[10px] font-bold uppercase rounded border-2 transition-colors ${
                    selectedOrQueue === 'Q12'
                      ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm'
                      : 'border-transparent text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  Attempt Q12
                </button>
                <div className="flex items-center text-[9px] font-bold text-slate-400">OR</div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOrQueue('Q13');
                    setMarks(prev => ({ ...prev, Q12: '' }));
                  }}
                  className={`flex-1 py-1.5 px-2 text-[10px] font-bold uppercase rounded border-2 transition-colors ${
                    selectedOrQueue === 'Q13'
                      ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm'
                      : 'border-transparent text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  Attempt Q13
                </button>
              </div>
            </div>
          )}

          {sectionQuestions.map((q) => {
            const isInactiveOr = q.isOr && q.id !== selectedOrQueue;

            return (
              <div key={q.id} className={isInactiveOr ? 'opacity-40 pointer-events-none hidden' : ''}>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 flex items-center justify-between">
                  <span>{q.id}: {q.label} <span className="text-slate-400">({q.co})</span></span>
                  <span className="text-slate-300">/ {q.maxMarks}</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max={q.maxMarks}
                  step="0.5"
                  value={marks[q.id] || ''}
                  onChange={(e) => handleMarkChange(q.id, e.target.value, q.maxMarks)}
                  placeholder="0"
                  className="w-full bg-slate-50 border-2 border-slate-200 p-2 text-sm font-bold focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 focus:bg-white"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t-2 border-slate-100 flex justify-between items-center mt-auto">
          <span className="text-[10px] font-bold uppercase text-slate-400">{sectionId} Subtotal</span>
          <span className="text-lg font-mono font-black text-slate-600">
            {stats.sections[sectionId].obtained} / {stats.sections[sectionId].max}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 overflow-x-hidden pb-10">
      <header className="h-20 bg-slate-900 text-white flex items-center justify-between px-4 sm:px-8 border-b-4 border-indigo-500 shadow-lg shrink-0">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight uppercase">
            <span className="hidden sm:inline">Introduction to Data Science</span> 
            <span className="sm:hidden">Data Science</span>
            <span className="text-indigo-400 ml-2">(24CST-281)</span>
          </h1>
          <p className="text-xs text-slate-400 font-medium tracking-widest mt-0.5 hidden sm:block">B.E. (HONS.) CSE — AI & ML • SEMESTER 4</p>
        </div>
        <div className="flex gap-4 sm:gap-8 text-right items-center">
          <div className="hidden md:flex flex-col">
            <span className="text-xs text-slate-400 uppercase">Total Marks</span>
            <span className="text-2xl font-mono font-bold leading-none">
              {stats.total.obtained.toString().padStart(2, '0')} / {stats.total.max}
            </span>
          </div>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 transition-colors text-xs font-bold uppercase rounded leading-none border border-rose-400 flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Paper</span>
            <span className="sm:hidden">Reset</span>
          </button>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 p-4 max-w-[1600px] w-full mx-auto overflow-y-auto">
        <div className="lg:col-span-9 flex flex-col gap-4">
          <div className="bg-slate-100 border-2 border-indigo-200 rounded p-4 flex gap-3 text-slate-700 items-start">
             <Info className="w-5 h-5 shrink-0 text-indigo-500 mt-0.5" />
             <div className="text-sm leading-relaxed">
               <p className="font-bold mb-0.5 uppercase tracking-wide text-xs text-indigo-800">Notice on Max Marks</p>
               <p>Calculations are based strictly on the exam table structure provided. The Grand Total sum is exactly <strong>54 marks</strong> (A:10 + B:14 + C:30). Consequently, Course Outcome (CO) max allocations are determined exactly from these values.</p>
             </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 flex-1 items-stretch">
            {renderSection('A', 'Section A', 'Fundamental Concepts')}
            {renderSection('B', 'Section B', 'Core Principles')}
            {renderSection('C', 'Section C', 'Advanced Methods')}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-4 min-h-[400px]">
          <div className="bg-slate-900 border-2 border-slate-900 p-5 rounded flex-1 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div>
                <h2 className="text-[10px] font-black uppercase text-indigo-400 mb-4 tracking-widest border-b border-slate-700 pb-2">
                  Course Outcomes Breakdown
                </h2>
                <div className="space-y-5">
                  {(Object.entries(stats.cos) as [CO, typeof stats.cos[CO]][]).map(([co, data]) => {
                    const colors = CO_COLORS[co];
                    const percentage = data.max > 0 ? Math.round((data.obtained / data.max) * 100) : 0;
                    
                    return (
                      <div key={co} className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-black text-white uppercase items-end">
                          <span>{co} <span className="text-slate-500 ml-1 font-bold tracking-wider">({data.obtained}/{data.max})</span></span>
                          <span className={colors.text}>{percentage}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full">
                          <div
                            className={`h-full transition-all duration-500 rounded-full ${colors.bg}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-700 mt-8">
              <div className="flex justify-between items-end mb-2">
                <span className="text-[10px] font-bold uppercase text-slate-400">Aggregated Score</span>
                <span className="text-4xl font-mono font-black text-white leading-none">
                  {stats.total.obtained.toString().padStart(2, '0')}
                </span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 transition-all duration-500"
                  style={{ width: `${stats.total.max > 0 ? (stats.total.obtained / stats.total.max) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
