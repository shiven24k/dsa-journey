"use client";

import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Info, ArrowRight, Target, Code, Clock, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type StepStatus = 'start' | 'checking' | 'found' | 'evaluating' | 'swapping' | 'done';

type Step = {
  array: number[];
  p1: number;
  p2: number;
  p1Label: string;
  p2Label: string;
  message: string;
  status: StepStatus;
  vars: Record<string, string | number>;
  lines: number[];
};

type Problem = {
  id: string;
  title: string;
  desc: string;
  timeComplexity: string;
  spaceComplexity: string;
  generator: () => Step[];
  javaCode: string[];
};

// --- ALGORITHM STEP GENERATORS ---

const generateTwoSumSteps = (): Step[] => {
  const arr = [2, 7, 11, 15, 19, 21];
  const target = 26;
  const steps: Step[] = [];
  let l = 0;
  let r = arr.length - 1;

  steps.push({
    array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
    message: "Two Sum (Sorted): We need to find two numbers that add up to 26. We place 'L' at the start and 'R' at the end.",
    status: 'start', vars: { Target: target, Sum: '?' }, lines: [2, 3]
  });

  while (l < r) {
    let sum = arr[l] + arr[r];
    steps.push({
      array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
      message: `Checking ${arr[l]} + ${arr[r]} = ${sum}. Target is ${target}.`,
      status: 'checking', vars: { Target: target, Sum: sum }, lines: [4, 5]
    });

    if (sum === target) {
      steps.push({
        array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
        message: `Match Found! ${arr[l]} + ${arr[r]} = ${target}. Since it's exactly the target, we are done!`,
        status: 'found', vars: { Target: target, Sum: sum }, lines: [6, 7]
      });
      break;
    } else if (sum < target) {
      steps.push({
        array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
        message: `Sum (${sum}) is LESS than target (${target}). Since the array is sorted, we move 'L' right to increase the sum.`,
        status: 'evaluating', vars: { Target: target, Sum: sum }, lines: [8, 9]
      });
      l++;
    } else {
      steps.push({
        array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
        message: `Sum (${sum}) is GREATER than target (${target}). Since the array is sorted, we move 'R' left to decrease the sum.`,
        status: 'evaluating', vars: { Target: target, Sum: sum }, lines: [10, 11]
      });
      r--;
    }
  }
  return steps;
};

const generateMoveZerosSteps = (): Step[] => {
  let arr = [0, 1, 0, 3, 12];
  const steps: Step[] = [];
  let slow = 0;

  steps.push({
    array: [...arr], p1: slow, p2: 0, p1Label: 'Slow', p2Label: 'Fast',
    message: "Move Zeros (Same Direction): We want to move all 0s to the end. 'Fast' scans the array, 'Slow' tracks where the next non-zero should go.",
    status: 'start', vars: {}, lines: [2]
  });

  for (let fast = 0; fast < arr.length; fast++) {
    steps.push({
      array: [...arr], p1: slow, p2: fast, p1Label: 'Slow', p2Label: 'Fast',
      message: `'Fast' pointer looks at element ${arr[fast]}.`,
      status: 'checking', vars: {}, lines: [3, 4]
    });

    if (arr[fast] !== 0) {
      let temp = arr[slow];
      arr[slow] = arr[fast];
      arr[fast] = temp;
      steps.push({
        array: [...arr], p1: slow, p2: fast, p1Label: 'Slow', p2Label: 'Fast',
        message: `It's non-zero! We swap elements at 'Slow' and 'Fast'.`,
        status: 'swapping', vars: {}, lines: [5, 6, 7]
      });
      slow++;
      steps.push({
        array: [...arr], p1: slow, p2: fast, p1Label: 'Slow', p2Label: 'Fast',
        message: `Increment 'Slow' by 1 to prepare for the next non-zero.`,
        status: 'evaluating', vars: {}, lines: [8]
      });
    } else {
      steps.push({
        array: [...arr], p1: slow, p2: fast, p1Label: 'Slow', p2Label: 'Fast',
        message: `It's a zero. 'Fast' just moves forward, leaving 'Slow' behind.`,
        status: 'evaluating', vars: {}, lines: [4]
      });
    }
  }
  
  steps.push({
    array: [...arr], p1: slow, p2: arr.length - 1, p1Label: 'Slow', p2Label: 'Fast',
    message: `Done! All non-zeros are at the front, and zeros naturally fell to the back.`,
    status: 'done', vars: {}, lines: [11]
  });
  return steps;
};

const generateWaterSteps = (): Step[] => {
  const arr = [1, 8, 6, 2, 5, 4, 8, 3, 7];
  const steps: Step[] = [];
  let l = 0;
  let r = arr.length - 1;
  let maxArea = 0;

  steps.push({
    array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
    message: "Container With Most Water: Find two lines that hold the most water. Pointers start at opposite ends for maximum width.",
    status: 'start', vars: { 'Max Area': 0, 'Current Area': '?' }, lines: [2, 3, 4]
  });

  while (l < r) {
    let width = r - l;
    let height = Math.min(arr[l], arr[r]);
    let area = width * height;
    
    steps.push({
      array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
      message: `Width: ${width}, Height: min(${arr[l]}, ${arr[r]}) = ${height}. Area = ${area}.`,
      status: 'checking', vars: { 'Max Area': maxArea, 'Current Area': area }, lines: [5, 6, 7, 8]
    });

    if (area > maxArea) {
      maxArea = area;
      steps.push({
        array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
        message: `New Max Area found! Updating to ${maxArea}.`,
        status: 'found', vars: { 'Max Area': maxArea, 'Current Area': area }, lines: [9]
      });
    }

    if (arr[l] < arr[r]) {
      steps.push({
        array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
        message: `Left height (${arr[l]}) is smaller. Moving 'L' right hoping to find a taller line.`,
        status: 'evaluating', vars: { 'Max Area': maxArea, 'Current Area': area }, lines: [10, 11]
      });
      l++;
    } else {
      steps.push({
        array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
        message: `Right height (${arr[r]}) is smaller (or equal). Moving 'R' left hoping to find a taller line.`,
        status: 'evaluating', vars: { 'Max Area': maxArea, 'Current Area': area }, lines: [12, 13]
      });
      r--;
    }
  }
  
  steps.push({
    array: [...arr], p1: l, p2: r, p1Label: 'L', p2Label: 'R',
    message: `Pointers met. Algorithm finished. The maximum water trapped is ${maxArea}.`,
    status: 'done', vars: { 'Max Area': maxArea, 'Current Area': '-' }, lines: [16]
  });
  
  return steps;
};

const PROBLEMS: Problem[] = [
  {
    id: 'two-sum',
    title: 'Two Sum II (Opposite Ends)',
    desc: 'Find two numbers in a sorted array that add up to a target.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    generator: generateTwoSumSteps,
    javaCode: [
      "class Solution {",
      "    public int[] twoSum(int[] numbers, int target) {",
      "        int l = 0;",
      "        int r = numbers.length - 1;",
      "        while (l < r) {",
      "            int sum = numbers[l] + numbers[r];",
      "            if (sum == target) {",
      "                return new int[]{l + 1, r + 1};",
      "            } else if (sum < target) {",
      "                l++;",
      "            } else {",
      "                r--;",
      "            }",
      "        }",
      "        return new int[]{-1, -1};",
      "    }",
      "}"
    ]
  },
  {
    id: 'move-zeros',
    title: 'Move Zeros (Fast & Slow)',
    desc: 'Move all 0s to the end while maintaining order of other elements.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    generator: generateMoveZerosSteps,
    javaCode: [
      "class Solution {",
      "    public void moveZeroes(int[] nums) {",
      "        int slow = 0;",
      "        for (int fast = 0; fast < nums.length; fast++) {",
      "            if (nums[fast] != 0) {",
      "                int temp = nums[slow];",
      "                nums[slow] = nums[fast];",
      "                nums[fast] = temp;",
      "                slow++;",
      "            }",
      "        }",
      "    }",
      "}"
    ]
  },
  {
    id: 'water',
    title: 'Container With Most Water',
    desc: 'Find two lines that form a container holding the most water.',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    generator: generateWaterSteps,
    javaCode: [
      "class Solution {",
      "    public int maxArea(int[] height) {",
      "        int l = 0;",
      "        int r = height.length - 1;",
      "        int maxArea = 0;",
      "        while (l < r) {",
      "            int width = r - l;",
      "            int h = Math.min(height[l], height[r]);",
      "            int area = width * h;",
      "            maxArea = Math.max(maxArea, area);",
      "            if (height[l] < height[r]) {",
      "                l++;",
      "            } else {",
      "                r--;",
      "            }",
      "        }",
      "        return maxArea;",
      "    }",
      "}"
    ]
  }
];

// --- MAIN COMPONENT ---

export default function App() {
  const [activeProblemId, setActiveProblemId] = useState(PROBLEMS[0].id);
  const [steps, setSteps] = useState<Step[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Load problem steps
  useEffect(() => {
    const problem = PROBLEMS.find(p => p.id === activeProblemId);
    if (problem) {
      setSteps(problem.generator());
      setCurrentStepIdx(0);
      setIsPlaying(false);
    }
  }, [activeProblemId]);

  // Playback timer
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (isPlaying && currentStepIdx < steps.length - 1) {
      timer = setTimeout(() => {
        setCurrentStepIdx(prev => prev + 1);
      }, 1500); // 1.5 seconds per step
    } else if (currentStepIdx >= steps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIdx, steps.length]);

  const handleNext = () => {
    if (currentStepIdx < steps.length - 1) setCurrentStepIdx(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentStepIdx > 0) setCurrentStepIdx(prev => prev - 1);
  };

  const handleReset = () => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
  };

  if (steps.length === 0) return null;

  const currentStep = steps[currentStepIdx];
  const problem = PROBLEMS.find(p => p.id === activeProblemId) ?? PROBLEMS[0];

  // Helper to determine block color based on status and pointers
  const getBlockColor = (idx: number) => {
    const isP1 = idx === currentStep.p1;
    const isP2 = idx === currentStep.p2;
    
    if (currentStep.status === 'found' && (isP1 || isP2)) return 'bg-green-500 text-white border-green-600 shadow-green-200 shadow-lg scale-110 z-10';
    if (currentStep.status === 'swapping' && (isP1 || isP2)) return 'bg-purple-500 text-white border-purple-600 shadow-purple-200 shadow-lg scale-110 z-10';
    if (currentStep.status === 'checking' && (isP1 || isP2)) return 'bg-yellow-100 border-yellow-400 text-yellow-900';
    
    // Default pointer colors if not actively doing an action
    if (isP1 && isP2) return 'bg-gradient-to-r from-blue-100 to-red-100 border-gray-400'; // overlapping
    if (isP1) return 'bg-blue-50 border-blue-400 text-blue-900';
    if (isP2) return 'bg-red-50 border-red-400 text-red-900';
    
    return 'bg-white border-gray-200 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center py-8 px-4 sm:px-8">
      
      {/* Header */}
      <Card className="max-w-5xl w-full mb-8 text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-extrabold tracking-tight">Two-Pointer Visualizer</CardTitle>
          <CardDescription className="max-w-2xl mx-auto text-base">
            Understand classic Data Structure algorithms by watching how two pointers navigate an array to find optimal solutions efficiently.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar: Select Problem */}
        <Card className="lg:col-span-1 gap-4">
          <CardHeader className="pb-0">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Select Algorithm</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-0">
          {PROBLEMS.map(p => (
            <Button
              key={p.id}
              onClick={() => setActiveProblemId(p.id)}
              variant={activeProblemId === p.id ? 'default' : 'outline'}
              className={`h-auto whitespace-normal p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                activeProblemId === p.id 
                  ? 'border-primary/50 shadow-sm' 
                  : 'hover:border-primary/40'
              }`}
            >
              <h3 className="font-bold mb-1">
                {p.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-tight">{p.desc}</p>
            </Button>
          ))}
          </CardContent>
        </Card>

        {/* Main Visualization Area */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Canvas */}
          <Card className="p-0 overflow-hidden">
            <CardContent className="p-8 flex flex-col items-center justify-center min-h-[350px] relative">
            
            {/* Array Container */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 relative z-10 w-full px-4">
              {currentStep.array.map((val: number, idx: number) => {
                const isP1 = idx === currentStep.p1;
                const isP2 = idx === currentStep.p2;
                
                return (
                  <div key={idx} className="flex flex-col items-center">
                    {/* The Array Box */}
                    <div 
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl border-2 flex items-center justify-center text-xl sm:text-2xl font-bold transition-all duration-300 ${getBlockColor(idx)}`}
                    >
                      {val}
                    </div>
                    
                    {/* Index label */}
                    <div className="text-[10px] text-slate-400 mt-1 font-mono">[{idx}]</div>

                    {/* Pointers Container (Underneath) */}
                    <div className="h-16 mt-2 relative w-full flex justify-center">
                      {/* P1 Pointer */}
                      {isP1 && (
                        <div className={`absolute flex flex-col items-center transition-all duration-300 ${isP1 && isP2 ? '-ml-6' : ''}`}>
                          <ArrowRight className="-rotate-90 text-blue-500 w-6 h-6 animate-bounce" />
                          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded shadow-sm mt-1">
                            {currentStep.p1Label}
                          </span>
                        </div>
                      )}
                      {/* P2 Pointer */}
                      {isP2 && (
                        <div className={`absolute flex flex-col items-center transition-all duration-300 ${isP1 && isP2 ? 'ml-6' : ''}`}>
                          <ArrowRight className="-rotate-90 text-red-500 w-6 h-6 animate-bounce" style={{ animationDelay: '0.2s' }} />
                          <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded shadow-sm mt-1">
                            {currentStep.p2Label}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
            </CardContent>
          </Card>

          {/* Lower Panel: Controls & Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Dashboard Variables & Complexity */}
            <div className="md:col-span-1 flex flex-col gap-4">
              
              {/* State Variables */}
              <Card>
                <CardContent className="p-5">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Target className="w-4 h-4" /> State Variables
                </h3>
                <div className="space-y-3">
                  {Object.entries(currentStep.vars).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-center bg-muted/40 p-3 rounded-lg border">
                      <span className="text-sm font-medium text-muted-foreground">{key}</span>
                      <span className="text-lg font-bold text-primary font-mono">{val}</span>
                    </div>
                  ))}
                  {Object.keys(currentStep.vars).length === 0 && (
                    <div className="text-sm text-muted-foreground italic">No extra variables tracked for this algorithm.</div>
                  )}
                </div>
                </CardContent>
              </Card>

              {/* Complexity Dashboard */}
              <Card>
                <CardContent className="p-5">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Complexity
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-muted/40 p-3 rounded-lg border">
                    <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" /> Time
                    </span>
                    <span className="text-lg font-bold text-primary font-mono">{problem.timeComplexity}</span>
                  </div>
                  <div className="flex justify-between items-center bg-muted/40 p-3 rounded-lg border">
                    <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <Database className="w-3.5 h-3.5" /> Space
                    </span>
                    <span className="text-lg font-bold text-primary font-mono">{problem.spaceComplexity}</span>
                  </div>
                </div>
                </CardContent>
              </Card>

            </div>

            {/* Explainer & Controls */}
            <div className="md:col-span-2 flex flex-col gap-4">
              
              {/* Narrative Box */}
              <Card className="flex-1 min-h-[120px] bg-accent/40 border-accent">
                <CardContent className="p-6 flex flex-col justify-center">
                <div className="flex items-start gap-3">
                  <Info className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <span className="inline-block px-2 py-1 bg-primary/15 text-primary text-[10px] font-bold uppercase rounded mb-2 tracking-wider">
                      Step {currentStepIdx + 1} of {steps.length}
                    </span>
                    <p className="text-lg font-medium leading-relaxed">
                      {currentStep.message}
                    </p>
                  </div>
                </div>
                </CardContent>
              </Card>

              {/* Playback Controls */}
              <Card>
                <CardContent className="p-4 flex items-center justify-between">
                
                <div className="flex gap-2">
                  <Button 
                    onClick={handleReset}
                    variant="outline"
                    size="icon"
                    title="Reset"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </Button>
                  <Button 
                    onClick={handlePrev}
                    disabled={currentStepIdx === 0}
                    variant="outline"
                    size="icon"
                    title="Previous Step"
                  >
                    <SkipBack className="w-5 h-5" />
                  </Button>
                </div>

                <Button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={currentStepIdx === steps.length - 1}
                  className="w-32"
                >
                  {isPlaying ? (
                    <><Pause className="w-5 h-5 fill-current" /> Pause</>
                  ) : (
                    <><Play className="w-5 h-5 fill-current" /> Auto Play</>
                  )}
                </Button>

                <div className="flex gap-2">
                  <Button 
                    onClick={handleNext}
                    disabled={currentStepIdx === steps.length - 1}
                    variant="outline"
                    size="icon"
                    title="Next Step"
                  >
                    <SkipForward className="w-5 h-5" />
                  </Button>
                </div>

                </CardContent>
              </Card>

            </div>
          </div>

          {/* Java Code View */}
          <Card className="overflow-hidden mt-2 p-0 bg-slate-900 border-slate-800 text-slate-200">
            <div className="bg-slate-800 px-5 py-3 flex items-center gap-3 border-b border-slate-700">
              <Code className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-bold text-slate-200 uppercase tracking-wider">Java Implementation</span>
            </div>
            <CardContent className="p-4 overflow-x-auto text-sm font-mono leading-relaxed max-h-[350px] overflow-y-auto">
              {problem.javaCode.map((line, idx) => {
                const isActive = currentStep.lines?.includes(idx);
                return (
                  <div 
                    key={idx} 
                    className={`flex items-start transition-colors duration-200 ${
                      isActive ? 'bg-slate-800/80 border-l-4 border-emerald-400 -ml-4 pl-3' : 'border-l-4 border-transparent pl-0'
                    }`}
                  >
                    <span className="text-slate-600 w-8 text-right pr-4 select-none shrink-0">{idx}</span>
                    <span className={`${isActive ? 'text-emerald-300 font-semibold' : 'text-slate-300'} whitespace-pre`}>
                      {line}
                    </span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}