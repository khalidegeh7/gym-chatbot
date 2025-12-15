import fs from "fs";
import path from "path";

export type GymClass = {
    name: string;
    schedule: string;
    difficulty: string;
    trainer: string;
    description: string;
  };

export type Trainer = {
    name: string;
    specialty: string;
    bio: string;
  };
  
export type Membership = {
    type: string;
    price: string;
    description: string;
  };
  
export type GymData = {
    classes: GymClass[];
    trainers: Trainer[];
    memberships: Membership[];
  };

export function getGymData(): GymData {
    const filePath = path.join(process.cwd(), "data", "gym.json");
    const jsonData = fs.readFileSync(filePath, "utf-8");
    const data: GymData = JSON.parse(jsonData);
    return data;
  }
   
  