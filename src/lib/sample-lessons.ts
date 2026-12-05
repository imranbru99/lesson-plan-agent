export type SampleLesson = {
  title: string;
  subject: string;
  grade: string;
  minutes: number;
  objective: string;
  dayOffset: number;
};

export const SAMPLE_LESSONS: SampleLesson[] = [
  {
    title: "Photosynthesis in a Leaf Disk",
    subject: "Science",
    grade: "Grade 6",
    minutes: 45,
    objective: "Students explain how a leaf uses light, water, and carbon dioxide to store sugar.",
    dayOffset: 0,
  },
  {
    title: "Equivalent Fractions on a Number Line",
    subject: "Mathematics",
    grade: "Grade 5",
    minutes: 40,
    objective: "Students place two equivalent fractions on one number line and name the shared point.",
    dayOffset: 2,
  },
  {
    title: "Writing a Claim with a Quoted Detail",
    subject: "English",
    grade: "Grade 7",
    minutes: 50,
    objective: "Students write one claim about a short passage and support it with a quoted detail.",
    dayOffset: 4,
  },
  {
    title: "The Water Cycle in a Closed Jar",
    subject: "Science",
    grade: "Grade 4",
    minutes: 35,
    objective: "",
    dayOffset: 3,
  },
];
