import express from "express"
import cors from "cors";
import { resolve } from "bun";
import studentsRoutes from "./modules/students/students.routes";
export const app = express();
app.use(cors());
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Welcome to Full Stack TypeScript Starter Kit API");
});
app.get("/health",(req,res)=>{
  res.json({
  status:"ok",
  message:"Backend is running",
  })
})

//Register module routes
app.use("/api/students",studentsRoutes);
