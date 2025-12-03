"use client";

import React, { useState } from "react";

// --- MINECRAFT THEME CONFIGURATION ---
const MAX_TIME_UNIT = 500;
const BACKGROUND_COLOR = "bg-[#3C3C3C]"; // Cobblestone / Deep Stone
const CARD_BG_COLOR = "bg-[#6B5A4B]";   // Dark Oak Planks
const ACCENT_GREEN_CLASS = "text-[#A2CC7F]"; // Creeper/Slime Green (Primary Accent)
const ACCENT_BLUE_CLASS = "text-[#4793A2]"; // Diamond/Water Blue (Secondary Accent)
const BUTTON_BG = "bg-[#7E4C33]"; // Brown Wood Button
const BUTTON_HOVER = "hover:bg-[#996041]";
const BUTTON_BORDER = "border-b-4 border-[#5E3B2A]"; // Chiseled 3D effect
const TEXT_COLOR = "text-gray-100";
const FOOTER_NAME = "LENJOHN OPALONG"; // Kept Name

// Interfaces remain the same for type safety
interface Process {
  pid: string;
  arrival: number | "";
  burst: number | "";
}

interface ProcessResult extends Omit<Process, "arrival" | "burst"> {
  arrival: number;
  burst: number;
  completion: number;
  waiting: number;
  turnaround: number;
  remaining?: number;
}

const DEFAULT_PROCESS_DATA: Omit<Process, "pid"> = { arrival: "", burst: "" };

const getInitialProcesses = () => [
  { pid: "P1", ...DEFAULT_PROCESS_DATA },
  { pid: "P2", ...DEFAULT_PROCESS_DATA },
  { pid: "P3", ...DEFAULT_PROCESS_DATA },
  { pid: "P4", ...DEFAULT_PROCESS_DATA },
  { pid: "P5", ...DEFAULT_PROCESS_DATA },
];

// --- FCFS Logic (remains unchanged) ---
function fcfs(processes: { pid: string; arrival: number; burst: number }[]) {
  const procs = processes
    .map((p) => ({ ...p }))
    .sort((a, b) => a.arrival - b.arrival || a.pid.localeCompare(b.pid));

  const done: ProcessResult[] = [];
  let time = 0;
  const timeline: (string | "IDLE")[] = [];

  for (const current of procs) {
    let startTime = time;

    // 1. Check for IDLE time
    if (current.arrival > time) {
      const idleDuration = current.arrival - time;
      for (let i = 0; i < idleDuration; i++) {
        timeline.push("IDLE");
      }
      startTime = current.arrival;
    }

    // 2. Process Execution
    const completionTime = startTime + current.burst;
    for (let i = 0; i < current.burst; i++) {
      timeline.push(current.pid);
    }

    // 3. Update time and record results
    time = completionTime;

    done.push({
      ...current,
      completion: completionTime,
      turnaround: completionTime - current.arrival,
      waiting: completionTime - current.arrival - current.burst,
    });
  }

  // Compress the timeline: remove consecutive duplicates
  const compressedTimeline = timeline.reduce(
    (acc: (string | "IDLE")[], current) => {
      if (acc.length === 0 || acc[acc.length - 1] !== current) {
        acc.push(current);
      }
      return acc;
    },
    []
  );

  return { timeline: compressedTimeline, results: done };
}

export default function FCFSSimulator() {
  const [processes, setProcesses] = useState<Process[]>(getInitialProcesses());
  const [results, setResults] = useState<ProcessResult[] | null>(null);
  const [timeline, setTimeline] = useState<(string | "IDLE")[] | null>(null);
  const [error, setError] = useState("");

  const updateField = (i: number, field: keyof Process, value: string) => {
    const updated = [...processes];
    setError("");

    if (field === "pid") {
      updated[i].pid = value;
    } else {
      // Ensure only non-negative integers are entered
      if (!/^\d*$/.test(value)) return;
      updated[i][field] = value === "" ? "" : parseInt(value);
    }

    setProcesses(updated);
  };

  const addProcess = () => {
    setProcesses([
      ...processes,
      { pid: `P${processes.length + 1}`, arrival: "", burst: "" },
    ]);
    setResults(null);
    setTimeline(null);
  };

  const removeProcess = (i: number) => {
    const copy = [...processes];
    copy.splice(i, 1);

    const renumbered = copy.map((p, index) => ({ ...p, pid: `P${index + 1}` }));
    setProcesses(renumbered);
    setResults(null);
    setTimeline(null);
    setError("");
  };

  const resetProcesses = () => {
    setProcesses(getInitialProcesses());
    setResults(null);
    setTimeline(null);
    setError("");
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    i: number,
    field: "arrival" | "burst"
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();

      const nextPidIndex = i + 2;
      const nextId = `${field}-P${nextPidIndex}`;
      const nextElement = document.getElementById(nextId);

      if (nextElement) {
        nextElement.focus();
      } else if (i === processes.length - 1) {
        document.getElementById("add-process-button")?.focus();
      }
    }
  };

  const simulate = () => {
    setError("");
    setResults(null);
    setTimeline(null);

    const validProcesses: { pid: string; arrival: number; burst: number }[] =
      [];

    for (const p of processes) {
      if (!p.pid.trim()) {
        return setError("PID cannot be empty for any process.");
      }

      if (p.arrival === "" && p.burst === "") {
        continue;
      }

      if (p.arrival === "" || p.burst === "") {
        return setError(
          `Process ${p.pid}: Arrival Time and Burst Time must both be filled.`
        );
      }

      const arrival = Number(p.arrival);
      const burst = Number(p.burst);

      if (isNaN(arrival) || isNaN(burst)) {
        return setError(
          `Process ${p.pid}: Arrival Time and Burst Time must be valid numbers.`
        );
      }

      if (arrival < 0 || burst <= 0) {
        return setError(
          `Process ${p.pid}: Arrival Time must be ≥ 0 and Burst Time must be ≥ 1.`
        );
      }
      if (arrival > MAX_TIME_UNIT || burst > MAX_TIME_UNIT) {
        return setError(
          `Process ${p.pid}: Value too large. Times must be ≤ ${MAX_TIME_UNIT}.`
        );
      }

      validProcesses.push({ pid: p.pid, arrival, burst });
    }

    if (validProcesses.length === 0) {
      return setError("Please define at least one process.");
    }

    const out = fcfs(validProcesses);

    setResults(out.results.sort((a, b) => a.pid.localeCompare(b.pid)));
    setTimeline(out.timeline);
  };

  let avgW = 0,
    avgT = 0;

  if (results && results.length > 0) {
    avgW = results.reduce((a, b) => a + b.waiting, 0) / results.length;
    avgT = results.reduce((a, b) => a + b.turnaround, 0) / results.length;
  }

  return (
    // Updated: Minecraft Background
    <main className={`min-h-screen ${TEXT_COLOR} font-mono p-4 md:p-8 ${BACKGROUND_COLOR}`}>
      
      {/* Header/Title Section */}
      <div className="flex items-center border-b-4 border-[#2A2A2A] pb-3 mb-8">
        {/* Updated: Use Accent Green and blocky font simulation */}
        <h1 className={`text-4xl font-extrabold text-center md:text-left ${ACCENT_GREEN_CLASS} drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]`}>
          ⛏️ FCFS Scheduling Cauldron
        </h1>
      </div>

      {/* Main Content Area: Now uses a responsive grid layout */}
      <section className="max-w-7xl mx-auto">
        
        {/* Grid Container: Stacked on small screens, two columns (3/5 vs 2/5) on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Input Parameters Section (Left/Top Column - Takes 3/5 width on large screens) */}
          <div className="lg:col-span-3">
            {/* Updated: Blocky, Plank-like Card */}
            <div className={`p-6 border-4 border-[#3C3C3C] ${CARD_BG_COLOR} shadow-[4px_4px_0_rgba(0,0,0,0.8)]`}>
              <h2 className={`text-2xl font-bold mb-4 ${ACCENT_BLUE_CLASS}`}>📦 Resource Input</h2>

              <div className="mb-4 pb-4 border-b-2 border-gray-500">
                {/* Updated: Use Accent Green */}
                <p className={`text-sm font-semibold ${ACCENT_GREEN_CLASS}`}>
                  Algorithm: First Come, First Served (FCFS)
                </p>
                <p className="text-xs text-gray-300">
                  Max Time Unit: {MAX_TIME_UNIT}. A Non-preemptive scheduling policy.
                </p>
              </div>

              {error && (
                <div className="border-4 border-red-800 bg-red-900/50 p-3 mb-4 shadow-[2px_2px_0_rgba(0,0,0,0.8)]">
                  <p className="text-red-400 font-bold">⚠️ Redstone Error: {error}</p>
                </div>
              )}

              {/* Process Input Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border-4 border-[#3C3C3C]">
                  <thead>
                    <tr className="bg-gray-700">
                      <th className="p-3 border border-gray-600 w-[25%] min-w-[70px]">
                        Process
                      </th>
                      <th className="p-3 border border-gray-600 w-[25%]">
                        Arrival Time
                      </th>
                      <th className="p-3 border border-gray-600 w-[25%]">
                        Burst Time
                      </th>
                      <th className="p-3 border border-gray-600 w-[25%]">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {processes.map((p, i) => (
                      <tr key={i} className={`${CARD_BG_COLOR} hover:bg-[#8A715F] transition-colors`}>
                        {/* PID */}
                        <td className="p-2 border border-gray-600 text-center min-w-[70px]">
                          <input
                            value={p.pid}
                            readOnly
                            // Updated: Blocky input styling
                            className={`w-full text-center border-2 border-gray-800 p-2 font-mono 
                              bg-[#5A4B3E] ${TEXT_COLOR} cursor-not-allowed outline-none shadow-inner`}
                            placeholder={`P${i + 1}`}
                          />
                        </td>

                        {/* Arrival Time */}
                        <td className="p-2 border border-gray-600 text-center">
                          <input
                            type="text"
                            id={`arrival-${p.pid}`}
                            value={p.arrival}
                            onChange={(e) =>
                              updateField(i, "arrival", e.target.value)
                            }
                            onKeyDown={(e) => handleKeyDown(e, i, "arrival")}
                            // Updated: Blocky input styling
                            className={`w-full text-center border-2 border-gray-800 p-2 font-mono bg-stone-700 ${TEXT_COLOR} outline-none focus:border-${ACCENT_GREEN_CLASS}`}
                            placeholder="e.g., 0"
                            maxLength={MAX_TIME_UNIT.toString().length}
                          />
                        </td>

                        {/* Burst Time */}
                        <td className="p-2 border border-gray-600 text-center">
                          <input
                            type="text"
                            id={`burst-${p.pid}`}
                            value={p.burst}
                            onChange={(e) => updateField(i, "burst", e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, i, "burst")}
                            // Updated: Blocky input styling
                            className={`w-full text-center border-2 border-gray-800 p-2 font-mono bg-stone-700 ${TEXT_COLOR} outline-none focus:border-${ACCENT_GREEN_CLASS}`}
                            placeholder="e.g., 5"
                            maxLength={MAX_TIME_UNIT.toString().length}
                          />
                        </td>

                        {/* Action */}
                        <td className="p-2 border border-gray-600 text-center">
                          <button
                            onClick={() => removeProcess(i)}
                            // Updated: Minecraft TNT Button
                            className="bg-red-700 hover:bg-red-600 text-white text-xs py-2 px-3 border-b-4 border-red-900 transition duration-150 active:border-b-0 active:translate-y-1 shadow-lg"
                          >
                            🔥 Detonate
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <button
                  onClick={simulate}
                  // Updated: Minecraft Primary Button (Wood color)
                  className={` ${BUTTON_BG} ${BUTTON_HOVER} ${TEXT_COLOR} font-bold w-full sm:w-auto py-3 px-8 transition duration-150 active:border-b-0 active:translate-y-1 ${BUTTON_BORDER} shadow-xl`}
                >
                  🧱 CRAFT
                </button>

                <div className="flex space-x-4 w-full sm:w-auto justify-end">
                  <button
                    id="add-process-button"
                    onClick={addProcess}
                    // Updated: Minecraft Secondary Button
                    className={`${CARD_BG_COLOR} hover:bg-[#8A715F] ${TEXT_COLOR} py-2 px-4 border-b-4 border-[#504538] shadow-md transition duration-150 active:border-b-0 active:translate-y-1`}
                  >
                    + ADD
                  </button>
                  <button
                    onClick={resetProcesses}
                    // Updated: Reset Button (Stone)
                    className="bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 border-b-4 border-gray-900 shadow-md transition duration-150 active:border-b-0 active:translate-y-1"
                  >
                    RESET
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Simulation Output Section (Right/Bottom Column - Takes 2/5 width on large screens) */}
          {results && (
            <div className="lg:col-span-2">
              <SimulationOutput
                results={results}
                timeline={timeline}
                avgW={avgW}
                avgT={avgT}
                ACCENT_GREEN_CLASS={ACCENT_GREEN_CLASS}
                ACCENT_BLUE_CLASS={ACCENT_BLUE_CLASS}
                BACKGROUND_COLOR={BACKGROUND_COLOR}
                CARD_BG_COLOR={CARD_BG_COLOR}
                TEXT_COLOR={TEXT_COLOR}
              />
            </div>
          )}
          
        </div>

      </section>
      
      {/* Footer */}
      <footer className="border-t-2 border-[#2A2A2A] pt-4 mt-12 text-center text-sm text-gray-400">
        <p>
          &copy; {new Date().getFullYear()} **{FOOTER_NAME}**. All rights
          reserved.
        </p>
        <p>A First-Come, First-Served (FCFS) CPU Scheduling Block.</p>
      </footer>
    </main>
  );
}

// Separate component for Simulation Output to keep the main component cleaner
interface OutputProps {
  results: ProcessResult[];
  timeline: (string | "IDLE")[] | null;
  avgW: number;
  avgT: number;
  ACCENT_GREEN_CLASS: string;
  ACCENT_BLUE_CLASS: string;
  BACKGROUND_COLOR: string;
  CARD_BG_COLOR: string;
  TEXT_COLOR: string;
}

function SimulationOutput({ results, timeline, avgW, avgT, ACCENT_GREEN_CLASS, ACCENT_BLUE_CLASS, BACKGROUND_COLOR, CARD_BG_COLOR, TEXT_COLOR }: OutputProps) {
  return (
    // Updated: Blocky, Plank-like Card
    <section className={`p-6 border-4 border-[#3C3C3C] h-full ${CARD_BG_COLOR} shadow-[4px_4px_0_rgba(0,0,0,0.8)]`}>
      <div className="flex items-center border-b-2 border-gray-500 pb-3 mb-6">
        {/* Updated: Use Accent Blue */}
        <h2 className={`text-2xl font-bold ${ACCENT_BLUE_CLASS}`}>💎 Result Artifacts</h2>
      </div>

      {/* Gantt Chart/Timeline */}
      {timeline && (
        <>
          <h3 className="text-xl font-bold mb-3 text-white">
            Gantt Chart (Timeline)
          </h3>
          {/* Updated: Blocky, dark console look with horizontal scroll for smaller columns */}
          <div className={`p-3 mb-6 ${BACKGROUND_COLOR} text-gray-100 font-mono overflow-x-auto text-sm whitespace-nowrap border-4 border-gray-800 shadow-inner`}>
            
            <div className="mt-2 text-white flex flex-row">
                {timeline.map((item, index) => {
                    // Define colors for processes (block colors)
                    const isIdle = item === "IDLE";
                    // Color mapping for PIDs (using blocky/ore colors)
                    const bgColor = isIdle 
                        ? "bg-gray-600" // Stone/Bedrock
                        : (item === "P1" ? "bg-red-700" : // Redstone
                            item === "P2" ? "bg-green-700" : // Emerald
                            item === "P3" ? "bg-yellow-600" : // Gold
                            item === "P4" ? "bg-blue-700" : // Lapis/Diamond
                            item === "P5" ? "bg-purple-700" : // Amethyst
                            "bg-stone-600"); 
                    
                    // Style to look like a thick block
                    return (
                        <span 
                            key={index} 
                            className={`inline-block ${bgColor} text-white px-2 py-1 mx-0.5 font-bold shadow-[1px_1px_0_rgba(0,0,0,0.8)] border border-black`}
                            style={{minWidth: '60px', textAlign: 'center'}}
                        >
                            {item}
                        </span>
                    );
                })}
            </div>
            <p className="mt-4 text-gray-300 italic">Execution Order: {timeline.join(" → ")}</p>
          </div>
        </>
      )}
      <hr className="border-gray-700 my-6" />

      {/* Process Metrics Table */}
      <h3 className="text-xl font-bold mb-3 text-white">
        Process Mining Metrics
      </h3>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border-4 border-[#3C3C3C]">
          <thead>
            <tr className="bg-gray-700">
              <th className="p-3 border border-gray-600">P</th>
              <th className="p-3 border border-gray-600">Arr</th>
              <th className="p-3 border border-gray-600">Bur</th>
              <th className="p-3 border border-gray-600">Comp</th>
              {/* Updated: Use Accent Green background for Turnaround */}
              <th className="p-3 border border-gray-600 bg-[#A2CC7F] text-gray-900 font-bold text-xs drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)]">
                TAT
              </th>
              {/* Updated: Use Accent Blue background for Waiting */}
              <th className="p-3 border border-gray-600 bg-[#4793A2] text-gray-900 font-bold text-xs drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)]">
                WT
              </th>
            </tr>
          </thead>

          <tbody>
            {results.map((p) => (
              <tr key={p.pid} className={`${CARD_BG_COLOR} hover:bg-[#8A715F] transition-colors`}>
                <td className="p-2 border border-gray-600 text-center font-bold">
                  {p.pid}
                </td>
                <td className="p-2 border border-gray-600 text-center text-gray-300 text-sm">
                  {p.arrival}
                </td>
                <td className="p-2 border border-gray-600 text-center text-gray-300 text-sm">
                  {p.burst}
                </td>
                <td className="p-2 border border-gray-600 text-center text-gray-300 text-sm">
                  {p.completion}
                </td>
                {/* Updated: Use Accent Green color for Turnaround data */}
                <td className="p-2 border border-gray-600 text-center bg-[#A2CC7F]/40 text-[#A2CC7F] font-semibold text-sm">
                  {Math.round(p.turnaround)}
                </td>
                {/* Updated: Use Accent Blue color for Waiting data */}
                <td className="p-2 border border-gray-600 text-center bg-[#4793A2]/40 text-[#4793A2] font-semibold text-sm">
                  {Math.round(p.waiting)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 p-4 border-4 border-[#3C3C3C] bg-gray-700/50 shadow-[2px_2px_0_rgba(0,0,0,0.8)] flex flex-col justify-around text-base font-bold space-y-2">
        <p className="text-gray-300">
          Avg Waiting:{" "}
          {/* Updated: Use Accent Blue for Avg Waiting */}
          <span className={ACCENT_BLUE_CLASS}>{avgW.toFixed(2)} ticks</span>
        </p>
        <p className="text-gray-300">
          Avg Turnaround:{" "}
          {/* Updated: Use Accent Green for Avg Turnaround */}
          <span className={ACCENT_GREEN_CLASS}>{avgT.toFixed(2)} ticks</span>
        </p>
      </div>
    </section>
  );
}