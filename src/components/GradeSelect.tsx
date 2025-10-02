"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { gradeOptions } from '@/lib/curriculum';

type GradeSelectProps = {
  value: number;
  onValueChange: (value: number) => void;
};

export function GradeSelect({ value, onValueChange }: GradeSelectProps) {
  const selectedLabel = gradeOptions.find(opt => opt.value === value)?.label.split(' ')[0];

  return (
    <Select
      value={String(value)}
      onValueChange={(val) => onValueChange(Number(val))}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select Grade">
            {value > -1 ? selectedLabel : "Select Grade"}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {gradeOptions.map(option => (
          <SelectItem key={option.value} value={String(option.value)}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
