"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { GradeSelect } from './GradeSelect';
import type { Semester } from '@/lib/curriculum';

type SemesterCardProps = {
  semester: Semester;
  grades: { [courseCode: string]: number };
  onGradeChange: (courseCode: string, gradeValue: number) => void;
};

export function SemesterCard({ semester, grades, onGradeChange }: SemesterCardProps) {
  const sgpa = useMemo(() => {
    let totalPoints = 0;
    let totalCredits = 0;
    semester.courses.forEach(course => {
      const grade = grades[course.code];
      if (grade !== undefined && grade > -1) {
        totalPoints += course.credits * grade;
        totalCredits += course.credits;
      }
    });

    if (totalCredits === 0) {
      return 0;
    }
    return totalPoints / totalCredits;
  }, [semester, grades]);

  return (
    <Card className="flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl text-primary">Semester {semester.id}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Course</TableHead>
                <TableHead className="text-center w-[80px]">Credits</TableHead>
                <TableHead className="text-right pr-6 w-[170px]">Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {semester.courses.map(course => (
                <TableRow key={course.code}>
                  <TableCell className="pl-6">
                    <div className="font-medium">{course.name}</div>
                    <div className="text-sm text-muted-foreground">{course.code}</div>
                  </TableCell>
                  <TableCell className="text-center font-medium">{course.credits}</TableCell>
                  <TableCell className="text-right pr-6">
                    <GradeSelect
                      value={grades[course.code]}
                      onValueChange={(value) => onGradeChange(course.code, value)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 p-4 border-t mt-auto">
        <div className="w-full flex justify-between items-center">
          <span className="font-bold text-lg">SGPA</span>
          <span className="text-2xl font-bold text-accent font-headline">
            {sgpa.toFixed(2)}
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
