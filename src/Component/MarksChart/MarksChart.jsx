import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksChart = ({MarksPromis}) => {
    const markDataRes = use(MarksPromis)
     const marksData = markDataRes.data
     console.log(marksData);
     

     // data processing for the chart

     const marksCharData = marksData.map(studentData =>{
        const student = {
            id: studentData.student_id,
            name: studentData.name,
            math:studentData.mark.math,
            physics:studentData.mark.physics,
            chemistry:studentData.mark.chemistry
        }
        const avg = (student.math + student.chemistry + student.physics) /3;
        student.avg = avg ;
        
        return student
     })
     
     
    
    
    return (
        <div>
            <BarChart width={800} height={500} data={marksCharData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Bar dataKey="avg" fill='yellow' barSize={30}></Bar>
                <Bar dataKey="chemistry" fill='blue' barSize={30}></Bar>
                <Bar dataKey="physics" fill='green' barSize={30}></Bar>

                
            </BarChart>
        </div>
    );
};

export default MarksChart;

