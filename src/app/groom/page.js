"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MusicPlayer from "@/components/MusicPlayer";
import Story from "@/components/OurStory";
import Invitation from "@/components/InvitationCard"
import WeddingEvents from "@/components/WeddingEvents";
import Venue from "@/components/Venue";
import Footer from "@/components/Footer";
import Foot from "@/components/Foot";

export default function GroomPage() {
  const [isPlaying, setIsPlaying] = useState(true);
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#fdfbf7]">

      <Navbar />

      <Hero />

      <Story />

      <Invitation />

      <Venue />

      <Footer />
      <Foot />
        <MusicPlayer
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />

    </main>
  );
}