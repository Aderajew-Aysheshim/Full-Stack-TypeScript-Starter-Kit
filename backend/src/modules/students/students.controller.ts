import { getAllStudents } from "./students.service";
export const getStudents =(
  req:any,
  res:any
) =>{
  const students = getAllStudents();
  res.status(200).json({
    success:true,
    data:students,
  })
};