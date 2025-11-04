import React from "react";
import SliderSection from "./SliderSection";
import Symptoms from "./Symtoms";
import LabButtonCard from "./LabButtonCard";
import HealthConcerns from "./HealthConcerns";
import LabList from "./LabList";

export default function LabPage() {
  return (
    <div className="container my-4">
      <SliderSection />
         <Symptoms />
      <LabButtonCard />
      <HealthConcerns />
      <LabList />
    </div>
  );
}