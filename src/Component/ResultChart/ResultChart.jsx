import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const studentsData = [
  {
    student_id: "S001",
    name: "Arafat Bhuiyan",
    Math: 85,
    Physics: 78,
    Chemistry: 82,
  },
  {
    student_id: "S002",
    name: "Rahim Ahmed",
    Math: 92,
    Physics: 88,
    Chemistry: 90,
  },
  {
    student_id: "S003",
    name: "Karim Hasan",
    Math: 76,
    Physics: 81,
    Chemistry: 79,
  },
  {
    student_id: "S004",
    name: "Nusrat Jahan",
    Math: 89,
    Physics: 94,
    Chemistry: 91,
  },
  {
    student_id: "S005",
    name: "Tanvir Hossain",
    Math: 68,
    Physics: 72,
    Chemistry: 70,
  },
  {
    student_id: "S006",
    name: "Sabbir Khan",
    Math: 95,
    Physics: 91,
    Chemistry: 93,
  },
  {
    student_id: "S007",
    name: "Fahim Islam",
    Math: 72,
    Physics: 75,
    Chemistry: 78,
  },
  {
    student_id: "S008",
    name: "Jannat Akter",
    Math: 88,
    Physics: 84,
    Chemistry: 87,
  },
  {
    student_id: "S009",
    name: "Rakib Hossain",
    Math: 81,
    Physics: 79,
    Chemistry: 83,
  },
  {
    student_id: "S010",
    name: "Mim Akter",
    Math: 90,
    Physics: 92,
    Chemistry: 89,
  },
  {
    student_id: "S011",
    name: "Hasan Mahmud",
    Math: 77,
    Physics: 74,
    Chemistry: 76,
  },
  {
    student_id: "S012",
    name: "Sumaiya Rahman",
    Math: 93,
    Physics: 95,
    Chemistry: 94,
  },
  {
    student_id: "S013",
    name: "Imran Ali",
    Math: 69,
    Physics: 71,
    Chemistry: 68,
  },
  {
    student_id: "S014",
    name: "Tania Sultana",
    Math: 86,
    Physics: 89,
    Chemistry: 88,
  },
  {
    student_id: "S015",
    name: "Mehedi Hasan",
    Math: 80,
    Physics: 82,
    Chemistry: 81,
  },
  {
    student_id: "S016",
    name: "Nayeem Hossain",
    Math: 74,
    Physics: 77,
    Chemistry: 73,
  },
  {
    student_id: "S017",
    name: "Priya Das",
    Math: 91,
    Physics: 90,
    Chemistry: 92,
  },
  {
    student_id: "S018",
    name: "Shakil Ahmed",
    Math: 67,
    Physics: 69,
    Chemistry: 65,
  },
  {
    student_id: "S019",
    name: "Farzana Islam",
    Math: 84,
    Physics: 86,
    Chemistry: 85,
  },
  {
    student_id: "S020",
    name: "Arman Hossain",
    Math: 79,
    Physics: 83,
    Chemistry: 80,
  },
];




const ResultChart = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={studentsData}>
                <Line dataKey="Math" stroke='#FC2903'></Line>
                <XAxis dataKey="name" />
                <YAxis dataKey="Chemistry"></YAxis>
                {/* <Line dataKey="Physics"></Line>
                <Line dataKey="Chemistry"></Line> */}
            </LineChart>
        </div>
    );
};

export default ResultChart;