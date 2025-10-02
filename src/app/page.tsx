"use client";

import { useState, useEffect, useMemo } from 'react';
import { SemesterCard } from '@/components/SemesterCard';
import { curriculumData } from '@/lib/curriculum';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator } from 'lucide-react';

type Grades = { [courseCode: string]: number };

export default function Home() {
  const [grades, setGrades] = useState<Grades>({});
  const [targetSemester, setTargetSemester] = useState<number>(8);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const initialGrades: Grades = {};
    curriculumData.forEach(semester => {
      semester.courses.forEach(course => {
        initialGrades[course.code] = -1; // Default to 'Not Attempted'
      });
    });
    setGrades(initialGrades);
    setIsMounted(true);
  }, []);

  const handleGradeChange = (courseCode: string, gradeValue: number) => {
    setGrades(prev => ({ ...prev, [courseCode]: gradeValue }));
  };

  const { cgpa, totalCredits } = useMemo(() => {
    let totalPoints = 0;
    let totalCreds = 0;

    curriculumData
      .filter(s => s.id <= targetSemester)
      .forEach(semester => {
        semester.courses.forEach(course => {
          const grade = grades[course.code];
          if (grade !== undefined && grade > -1) {
            totalPoints += course.credits * grade;
            totalCreds += course.credits;
          }
        });
      });

    const calculatedCgpa = totalCreds > 0 ? totalPoints / totalCreds : 0;
    return { cgpa: calculatedCgpa, totalCredits: totalCreds };
  }, [grades, targetSemester]);

  if (!isMounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Calculator className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary">
          GradeGauge
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Your B.Tech IT SGPA & CGPA Calculator
        </p>
      </header>
      
      <div className="mb-10 flex justify-center">
        <Card className="w-full max-w-md shadow-lg border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-center text-2xl">Cumulative GPA (CGPA)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-4 w-full">
                <label htmlFor="semester-select" className="text-sm font-medium whitespace-nowrap">Up to Semester:</label>
                <Select value={String(targetSemester)} onValueChange={(v) => setTargetSemester(Number(v))}>
                  <SelectTrigger id="semester-select" className="flex-1">
                    <SelectValue/>
                  </SelectTrigger>
                  <SelectContent>
                    {curriculumData.map(s => <SelectItem key={s.id} value={String(s.id)}>{s.id}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="text-center mt-4">
                <p className="text-6xl font-bold font-headline text-accent">{cgpa.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Based on {totalCredits} successfully completed credits</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {curriculumData.map(semester => (
          <SemesterCard
            key={semester.id}
            semester={semester}
            grades={grades}
            onGradeChange={handleGradeChange}
          />
        ))}
      </div>

      <footer className="text-center mt-12 text-sm text-muted-foreground">
        <p>Built for a better academic journey.</p>
        <p>Font: Space Grotesk for headlines, Inter for body.</p>
      </footer>
    </main>
  );
}
