"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const stages = [
  {
    question: "Will you be my Valentine? 💖",
    gif: "/jump-bear.gif",
    noText: "No 😐",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/jump-bear.gif",
    noText: "Are you sure?? 🥺",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/jump-bear.gif",
    noText: "What if i gift you chocolate ?",
  },

  {
    question: "Will you be my Valentine? 💖",
    gif: "/bear-crying.gif",
    noText: "Pretty Please",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/jump-bear.gif",
    noText: "What about a date at restaurant from ghumi ghumi option ?",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/jump-bear.gif",
    noText: "Please Pookie",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/sad-bear.gif",
    noText: "but why ? 🥺",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/sad-bear.gif",
    noText: "I am going to die",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/sad-bear.gif",
    noText: "yep i am dead",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/sad-bear.gif",
    noText: "Ok now you're talking to Dhvani",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/sad-bear.gif",
    noText: "🥺🥺🥺",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/sad-bear.gif",
    noText: "Pretty Please",
  },
  {
    question: "Will you be my Valentine? 💖",
    gif: "/sad-bear.gif",
    noText: "No",
  },
];

export default function ValentinePage() {
  const [step, setStep] = useState(0);
  const [noHits, setNoHits] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const isFinalStage = step === stages.length - 1;

  // Growth logic: fast first, slow infinite
  const baseGrowth =
    step < stages.length - 1 ? step * 12 : step * 12 + noHits * 4;

  const rawSize = 64 + baseGrowth;

  // 👇 cap size on mobile, unlimited on desktop
  // const size = Math.min(rawSize, 240);
  // const fontSize = Math.min(16 + baseGrowth * 0.15, 28);

  const size = 64 + baseGrowth; // YES button square size
  const fontSize = 16 + baseGrowth * 0.15;

  // 🌹 Teddy switch condition
  const showRoseBear = size > 220;
  const currentGif = showRoseBear ? "/jump-bear.gif" : stages[step].gif;

  if (accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-4">
        <motion.h1
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-5xl font-bold text-pink-700 mb-4"
        >
          Yayyy 💖💘
        </motion.h1>

        {/* 🧸 KISS TEDDY */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
          className="mb-6"
        >
          <Image
            src="/bear-kiss.gif"
            alt="kissing teddy"
            width={260}
            height={260}
            priority
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-gray-700"
        >
          I knew you couldn’t say no 😌
          <br /> Happy Valentine’s Day 💌
        </motion.p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-[#FCFCFC]
 text-center px-4 overflow-hidden"
    >
      {/* 🧸 TEDDY */}
      <div
        key={currentGif}
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 120, opacity: 0 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="mb-6"
      >
        <Image src={currentGif} alt="teddy" width={220} height={220} priority />
      </div>

      {/* ❓ QUESTION */}
      <motion.h1 className="text-3xl font-semibold text-gray-800 mb-8">
        {stages[step].question}
      </motion.h1>

      {/* 🔘 BUTTONS */}
      <div className="flex items-center gap-[10px] sm:gap-[20px] w-full justify-center">
        {/* YES */}
        <motion.button
          style={{
            width: size,
            height: size,
            fontSize: fontSize,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          onClick={() => setAccepted(true)}
          className="
  bg-pink-500 text-white font-bold shadow-xl 
  flex items-center justify-center 
  whitespace-nowrap
  
"
        >
          Yes 💖
        </motion.button>

        {/* NO */}
        <motion.button
          onClick={() => {
            if (isFinalStage) {
              setNoHits((prev) => prev + 1);
            } else {
              setStep((prev) => prev + 1);
            }
          }}
          className="
    px-4 py-3 
    bg-gray-300 text-gray-700 
    text-sm sm:text-base
    max-w-[45vw] sm:max-w-none
    whitespace-normal break-words
    text-center
    rounded-md
  "
        >
          {showRoseBear ? "You already know 💕" : stages[step].noText}
        </motion.button>
      </div>
    </div>
  );
}
