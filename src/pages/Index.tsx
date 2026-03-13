
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, BarChart3 } from "lucide-react";
import fmsTrainerHero from "@/assets/fms-trainer-hero.jpg";

const Index = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Flight Simulator Trainers</h1>
        <p className="text-xl text-muted-foreground mt-2">
          Practice with high-fidelity simulation tools
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Airbus A320neo</CardTitle>
            <CardDescription>CFM LEAP-1A FMS Trainer</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <img 
              src={fmsTrainerHero} 
              alt="A320neo FMS Trainer Interface" 
              className="w-full rounded-md mb-4" 
            />
            <p>Train with a high-fidelity simulation of the Airbus A320neo Flight Management System (FMS) with CFM LEAP-1A engines.</p>
          </CardContent>
          <CardFooter>
            <Link to="/fms-trainer" className="w-full">
              <Button className="w-full">Launch Trainer</Button>
            </Link>
          </CardFooter>
        </Card>



        <Card className="flex flex-col opacity-60">
          <CardHeader>
            <CardTitle>Boeing 737 MAX</CardTitle>
            <CardDescription>Coming Soon</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <img 
              src="https://placehold.co/800x450/f0f0f0/777777?text=737+MAX+Trainer" 
              alt="737 MAX Trainer" 
              className="w-full rounded-md mb-4" 
            />
            <p>Our Boeing 737 MAX trainer is currently in development. Check back soon for updates.</p>
          </CardContent>
          <CardFooter>
            <Button disabled className="w-full">Coming Soon</Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col opacity-60">
          <CardHeader>
            <CardTitle>General Aviation</CardTitle>
            <CardDescription>Coming Soon</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <img 
              src="https://placehold.co/800x450/f0f0f0/777777?text=GA+Trainer" 
              alt="General Aviation Trainer" 
              className="w-full rounded-md mb-4" 
            />
            <p>Practice with a variety of general aviation aircraft systems including Garmin G1000 and conventional instruments.</p>
          </CardContent>
          <CardFooter>
            <Button disabled className="w-full">Coming Soon</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Index;
