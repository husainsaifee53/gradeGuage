export interface Course {
  code: string;
  name: string;
  credits: number;
}

export interface Semester {
  id: number;
  courses: Course[];
}

export interface Grade {
  label: string;
  value: number;
}

export const gradeOptions: Grade[] = [
  { label: 'O (Outstanding)', value: 10 },
  { label: 'A+ (Excellent)', value: 9 },
  { label: 'A (Very Good)', value: 8 },
  { label: 'B+ (Good)', value: 7 },
  { label: 'B (Above Average)', value: 6 },
  { label: 'C (Average)', value: 5 },
  { label: 'P (Pass)', value: 4 },
  { label: 'F (Fail)', value: 0 },
  { label: 'Ab (Absent)', value: 0 },
  { label: 'Not Attempted', value: -1 },
];

export const curriculumData: Semester[] = [
  {
    id: 1,
    courses: [
      { code: 'IT101', name: 'Engineering Physics', credits: 4 },
      { code: 'IT102', name: 'Mathematics I', credits: 4 },
      { code: 'IT103', name: 'Basic Electrical Engineering', credits: 3 },
      { code: 'IT104', name: 'Engineering Graphics', credits: 3 },
      { code: 'IT105', name: 'Introduction to C Programming', credits: 3 },
      { code: 'IT106', name: 'Physics Lab', credits: 1 },
      { code: 'IT107', name: 'Programming Lab', credits: 1 },
    ],
  },
  {
    id: 2,
    courses: [
      { code: 'IT201', name: 'Engineering Chemistry', credits: 4 },
      { code: 'IT202', name: 'Mathematics II', credits: 4 },
      { code: 'IT203', name: 'Data Structures', credits: 4 },
      { code: 'IT204', name: 'Digital Logic Design', credits: 3 },
      { code: 'IT205', name: 'Communication Skills', credits: 2 },
      { code: 'IT206', name: 'Chemistry Lab', credits: 1 },
      { code: 'IT207', name: 'Data Structures Lab', credits: 1 },
    ],
  },
  {
    id: 3,
    courses: [
      { code: 'IT301', name: 'Mathematics III', credits: 4 },
      { code: 'IT302', name: 'Object Oriented Programming', credits: 4 },
      { code: 'IT303', name: 'Computer Organization', credits: 3 },
      { code: 'IT304', name: 'Database Management Systems', credits: 4 },
      { code: 'IT305', name: 'OOP Lab', credits: 1 },
      { code: 'IT306', name: 'DBMS Lab', credits: 1 },
    ],
  },
  {
    id: 4,
    courses: [
      { code: 'IT401', name: 'Discrete Mathematics', credits: 4 },
      { code: 'IT402', name: 'Operating Systems', credits: 4 },
      { code: 'IT403', name: 'Design and Analysis of Algorithms', credits: 4 },
      { code: 'IT404', name: 'Software Engineering', credits: 3 },
      { code: 'IT405', name: 'OS Lab', credits: 1 },
      { code: 'IT406', name: 'Algorithms Lab', credits: 1 },
    ],
  },
  {
    id: 5,
    courses: [
      { code: 'IT501', name: 'Computer Networks', credits: 4 },
      { code: 'IT502', name: 'Theory of Computation', credits: 4 },
      { code: 'IT503', name: 'Web Technologies', credits: 3 },
      { code: 'IT504', name: 'Elective I', credits: 3 },
      { code: 'IT505', name: 'Computer Networks Lab', credits: 1 },
      { code: 'IT506', name: 'Web Tech Lab', credits: 1 },
    ],
  },
  {
    id: 6,
    courses: [
      { code: 'IT601', name: 'Compiler Design', credits: 4 },
      { code: 'IT602', name: 'Artificial Intelligence', credits: 4 },
      { code: 'IT603', name: 'Cryptography & Network Security', credits: 4 },
      { code: 'IT604', name: 'Elective II', credits: 3 },
      { code: 'IT605', name: 'Compiler Lab', credits: 1 },
      { code: 'IT606', name: 'Mini Project I', credits: 2 },
    ],
  },
  {
    id: 7,
    courses: [
      { code: 'IT701', name: 'Machine Learning', credits: 4 },
      { code: 'IT702', name: 'Cloud Computing', credits: 4 },
      { code: 'IT703', name: 'Elective III', credits: 3 },
      { code: 'IT704', name: 'Elective IV', credits: 3 },
      { code: 'IT705', name: 'ML Lab', credits: 1 },
      { code: 'IT706', name: 'Mini Project II', credits: 2 },
    ],
  },
  {
    id: 8,
    courses: [
      { code: 'IT801', name: 'Big Data Analytics', credits: 4 },
      { code: 'IT802', name: 'Internet of Things', credits: 4 },
      { code: 'IT803', name: 'Elective V', credits: 3 },
      { code: 'IT804', name: 'Major Project', credits: 6 },
    ],
  },
];
