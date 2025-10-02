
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
            { code: "MAT101", name: "LINEAR ALGEBRA AND CALCULUS", credits: 4 },
            { code: "PHT100", name: "ENGINEERING PHYSICS A", credits: 4 },
            { code: "CYT100", name: "ENGINEERING CHEMISTRY", credits: 4 },
            { code: "EST100", name: "ENGINEERING MECHANICS", credits: 3 },
            { code: "EST110", name: "ENGINEERING GRAPHICS", credits: 3 },
            { code: "EST120", name: "BASICS OF CIVIL & MECHANICAL ENGINEERING", credits: 4 },
            { code: "EST130", name: "BASICS OF ELECTRICAL AND ELECTRONICS ENGINEERING", credits: 4 },
            { code: "HUN101", name: "LIFE SKILLS", credits: 0 },
            { code: "PHL120", name: "ENGINEERING PHYSICS LAB", credits: 1 },
            { code: "CYL120", name: "ENGINEERING CHEMISTRY LAB", credits: 1 },
            { code: "ESL120", name: "CIVIL & MECHANICAL WORKSHOP", credits: 1 },
            { code: "ESL130", name: "ELECTRICAL & ELECTRONICS WORKSHOP", credits: 1 }
        ]
    },
    {
        id: 2,
        courses: [
            { code: "MAT102", name: "VECTOR CALCULUS, DIFFERENTIAL EQUATIONS AND TRANSFORMS", credits: 4 },
            { code: "HUN102", name: "PROFESSIONAL COMMUNICATION", credits: 0 },
            { code: "EST102", name: "PROGRAMING IN C", credits: 4 }
        ]
    },
    {
        id: 3,
        courses: [
            { code: "ITT201", name: "DATA STRUCTURES", credits: 4 },
            { code: "ITT203", name: "DIGITAL SYSTEM DESIGN", credits: 4 },
            { code: "ITT205", name: "PROBLEM SOLVING USING PYTHON", credits: 4 },
            { code: "MCN201", name: "SUSTAINABLE ENGINEERING", credits: 0 },
            { code: "HUT200", name: "PROFESSIONAL ETHICS", credits: 2 },
            { code: "ITL201", name: "DATA STRUCTURES LAB", credits: 2 },
            { code: "ITL203", name: "PROGRAMMING AND SYSTEM UTILITIES LAB", credits: 2 }
        ]
    },
    {
        id: 4,
        courses: [
            { code: "ITT202", name: "PRINCIPLES OF OBJECT ORIENTED TECHNIQUES", credits: 4 },
            { code: "ITT204", name: "COMPUTER ORGANIZATION", credits: 4 },
            { code: "ITT206", name: "DATABASE MANAGEMENT SYSTEMS", credits: 4 },
            { code: "MCN202", name: "CONSTITUTION OF INDIA", credits: 0 },
            { code: "EST200", name: "DESIGN AND ENGINEERING", credits: 2 },
            { code: "ITL202", name: "OBJECT ORIENTED TECHNIQUES LAB", credits: 2 },
            { code: "ITL204", name: "DATABASE MANAGEMENT SYSTEMS LAB", credits: 2 }
        ]
    },
    {
        id: 5,
        courses: [
            { code: "ITT301", name: "WEB APPLICATION DEVELOPMENT", credits: 4 },
            { code: "ITT303", name: "OPERATING SYSTEM CONCEPTS", credits: 4 },
            { code: "ITT305", name: "DATA COMMUNICATION AND NETWORKING", credits: 4 },
            { code: "ITT307", name: "FORMAL LANGUAGES AND AUTOMATA THEORY", credits: 4 },
            { code: "ITT309", name: "MANAGEMENT FOR SOFTWARE ENGINEERS", credits: 3 },
            { code: "HUT300", name: "INDUSTRIAL ECONOMICS & FOREIGN TRADE", credits: 3 },
            { code: "ITL331", name: "OPERATING SYSTEM AND NETWORK PROGRAMMING LAB", credits: 2 },
            { code: "ITL333", name: "WEB APPLICATION DEVELOPMENT LAB", credits: 2 }
        ]
    },
    {
        id: 6,
        courses: [
            { code: "ITT302", name: "INTERNETWORKING WITH TCP/IP", credits: 4 },
            { code: "ITT304", name: "ALGORITHM ANALYSIS AND DESIGN", credits: 4 },
            { code: "ITT306", name: "DATA SCIENCE", credits: 4 },
            { code: "ITT308", name: "COMPREHENSIVE COURSE WORK", credits: 1 },
            { code: "HUT310", name: "MANAGEMENT FOR ENGINEERS", credits: 3 },
            { code: "ITL332", name: "COMPUTER NETWORKS LAB", credits: 2 },
            { code: "ITD334", name: "MINIPROJECT", credits: 2 },
            { code: "ITT312", name: "USER INTERFACE AND USER EXPERIENCE DESIGN (PE-I)", credits: 3 },
            { code: "ITT322", name: "COMPILER DESIGN (PE-I)", credits: 3 },
            { code: "ITT332", name: "SOFT COMPUTING (PE-I)", credits: 3 },
            { code: "ITT342", name: "MICROPROCESSORS (PE-I)", credits: 3 },
            { code: "ITT352", name: "DISTRIBUTED SYSTEMS (PE-I)", credits: 3 },
            { code: "ITT362", name: "DIGITAL IMAGE PROCESSING (PE-I)", credits: 3 },
            { code: "ITT372", name: "SEMANTIC WEB (PE-I)", credits: 3 }
        ]
    },
    {
        id: 7,
        courses: [
            { code: "ITT401", name: "DATA ANALYTICS", credits: 3 },
            { code: "ITL411", name: "DATA ANALYTICS LAB", credits: 2 },
            { code: "ITQ413", name: "SEMINAR", credits: 2 },
            { code: "ITD415", name: "PROJECT PHASE I", credits: 2 },
            { code: "ITT413", name: "MOBILE COMPUTING (PE-II)", credits: 3 },
            { code: "ITT423", name: "ARTIFICIAL INTELLIGENCE (PE-II)", credits: 3 },
            { code: "ITT433", name: "OBJECT ORIENTED MODELLING AND DESIGN (PE-II)", credits: 3 },
            { code: "ITT443", name: "ADVANCED DATABASE MANAGEMENT SYSTEMS (PE-II)", credits: 3 },
            { code: "ITT453", name: "MACHINE LEARNING (PE-II)", credits: 3 },
            { code: "ITT463", name: "OPTIMIZATION AND METAHEURISTICS (PE-II)", credits: 3 },
            { code: "ITT473", name: "PROBABILISTIC AND STOCHASTIC MODELLING (PE-II)", credits: 3 },
            { code: "ITT415", name: "WEB DESIGNING (OE)", credits: 3 },
            { code: "ITT425", name: "MULTIMEDIA TECHNIQUES (OE)", credits: 3 },
            { code: "ITT435", name: "FREE AND OPEN SOURCE SOFTWARE (OE)", credits: 3 },
            { code: "ITT445", name: "MOBILE APPLICATION DEVELOPMENT (OE)", credits: 3 },
            { code: "ITT454", name: "SEARCH ENGINE OPTIMISATION (OE)", credits: 3 },
            { code: "ITT464", name: "COMPUTER GRAPHICS (OE)", credits: 3 },
            { code: "ITT474", name: "BLOCK CHAIN TECHNOLOGY (OE)", credits: 3 }
        ]
    },
    {
        id: 8,
        courses: [
            { code: "ITT402", name: "CRYPTOGRAPHY ANDNETWORK SECURITY", credits: 3 },
            { code: "ITT404", name: "COMPREHENSIVE COURSE VIVA", credits: 1 },
            { code: "ITD416", name: "PROJECT PHASE II", credits: 4 },
            { code: "ITT414", name: "COMPUTER VISION (PE-III)", credits: 3 },
            { code: "ITT424", name: "CYBER AND NETWORK FORENSICS (PE-III)", credits: 3 },
            { code: "ITT434", name: "CLOUD COMPUTING (PE-III)", credits: 3 },
            { code: "ITT444", name: "DATA MININGAND WAREHOUSING (PE-III)", credits: 3 },
            { code: "ITT456", name: "HUMAN COMPUTER INTERFACING (PE-IV)", credits: 3 },
            { code: "ITT466", name: "PARALLEL PROCESSING (PE-IV)", credits: 3 },
            { code: "ITT476", name: "NETWORK SCIENCE (PE-IV)", credits: 3 },
            { code: "ITT418", name: "INFORMATION STORAGE MANAGEMENT (PE-V)", credits: 3 },
            { code: "ITT428", name: "SOFTWARE QUALITY ASSURANCE (PE-V)", credits: 3 },
            { code: "ITT438", name: "SOFTWARE ARCHITECTURE (PE-V)", credits: 3 },
            { code: "ITT448", name: "NETWORK ON CHIP (PE-V)", credits: 3 },
            { code: "ITT458", name: "NATURAL LANGUAGE PROCESSING (PE-V)", credits: 3 },
            { code: "ITT468", name: "BIO-INFORMATICS (PE-V)", credits: 3 },
            { code: "ITT478", name: "DEEP LEARNING (PE-V)", credits: 3 }
        ]
    }
];
