import { useState, useEffect } from 'react';
import { 
  Code, Play, Copy, Download, RotateCcw, Settings, 
  Terminal, FileText, Check, AlertCircle, ChevronDown,
  Maximize2, Minimize2 
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface CodeEditorProps {
  isVisible: boolean;
  onClose: () => void;
}

interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

interface ExecutionResult {
  output: string;
  error: string | null;
  executionTime: number;
  memoryUsage: number;
  testsPassed: number;
  totalTests: number;
}

const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript', extension: 'js' },
  { value: 'python', label: 'Python', extension: 'py' },
  { value: 'java', label: 'Java', extension: 'java' },
  { value: 'cpp', label: 'C++', extension: 'cpp' },
  { value: 'csharp', label: 'C#', extension: 'cs' },
  { value: 'go', label: 'Go', extension: 'go' },
  { value: 'rust', label: 'Rust', extension: 'rs' },
  { value: 'sql', label: 'SQL', extension: 'sql' }
];

const CODE_TEMPLATES = {
  javascript: `// Two Sum Problem
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

function twoSum(nums, target) {
    // Your solution here
    
}

// Example usage:
// console.log(twoSum([2,7,11,15], 9)); // [0,1]`,
  
  python: `# Two Sum Problem
# Given an array of integers nums and an integer target,
# return indices of the two numbers such that they add up to target.

def two_sum(nums, target):
    # Your solution here
    pass

# Example usage:
# print(two_sum([2,7,11,15], 9))  # [0,1]`,
  
  java: `// Two Sum Problem
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Your solution here
        
    }
}`,
  
  cpp: `// Two Sum Problem
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

#include <vector>
#include <iostream>

class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        // Your solution here
        
    }
};`,
  
  csharp: `// Two Sum Problem
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

using System;

public class Solution {
    public int[] TwoSum(int[] nums, int target) {
        // Your solution here
        
    }
}`,
  
  go: `// Two Sum Problem
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

package main

import "fmt"

func twoSum(nums []int, target int) []int {
    // Your solution here
    
}

func main() {
    result := twoSum([]int{2, 7, 11, 15}, 9)
    fmt.Println(result) // [0 1]
}`,
  
  rust: `// Two Sum Problem
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.

impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        // Your solution here
        
    }
}`,
  
  sql: `-- Employee Database Query
-- Find all employees with salary greater than average salary

SELECT employee_id, name, salary, department
FROM employees
WHERE salary > (
    -- Your solution here
    
);`
};

const TEST_CASES: Record<string, TestCase[]> = {
  javascript: [
    {
      input: '[2,7,11,15], 9',
      expectedOutput: '[0,1]',
      description: 'Basic case: first two elements sum to target'
    },
    {
      input: '[3,2,4], 6',
      expectedOutput: '[1,2]',
      description: 'Target sum using elements at indices 1 and 2'
    },
    {
      input: '[3,3], 6',
      expectedOutput: '[0,1]',
      description: 'Same element used twice'
    }
  ],
  python: [
    {
      input: '[2,7,11,15], 9',
      expectedOutput: '[0,1]',
      description: 'Basic case: first two elements sum to target'
    },
    {
      input: '[3,2,4], 6',
      expectedOutput: '[1,2]',
      description: 'Target sum using elements at indices 1 and 2'
    }
  ]
};

export function CodeEditor({ isVisible, onClose }: CodeEditorProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [code, setCode] = useState(CODE_TEMPLATES.javascript);
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState('editor');
  const [fontSize, setFontSize] = useState(14);

  useEffect(() => {
    setCode(CODE_TEMPLATES[selectedLanguage as keyof typeof CODE_TEMPLATES] || '');
    setExecutionResult(null);
  }, [selectedLanguage]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setActiveTab('output');
    
    // Simulate code execution
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock execution results
    const mockResults: ExecutionResult = {
      output: selectedLanguage === 'javascript' 
        ? '[0, 1]\nTest case 1: PASSED\nTest case 2: PASSED\nTest case 3: PASSED' 
        : selectedLanguage === 'python'
        ? '[0, 1]\nTest case 1: PASSED\nTest case 2: PASSED'
        : selectedLanguage === 'sql'
        ? 'employee_id | name         | salary | department\n101         | John Smith   | 75000  | Engineering\n102         | Jane Doe     | 82000  | Engineering\n105         | Bob Johnson  | 68000  | Marketing'
        : 'Compilation successful\nExecution completed',
      error: Math.random() > 0.8 ? 'SyntaxError: Unexpected token on line 5' : null,
      executionTime: Math.random() * 1000 + 100,
      memoryUsage: Math.random() * 50 + 10,
      testsPassed: Math.random() > 0.3 ? (TEST_CASES[selectedLanguage]?.length || 3) : Math.floor(Math.random() * 2),
      totalTests: TEST_CASES[selectedLanguage]?.length || 3
    };
    
    setExecutionResult(mockResults);
    setIsRunning(false);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
  };

  const handleDownloadCode = () => {
    const language = LANGUAGES.find(l => l.value === selectedLanguage);
    const filename = `interview_solution.${language?.extension || 'txt'}`;
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetCode = () => {
    if (window.confirm('Are you sure you want to reset the code? This will lose your current work.')) {
      setCode(CODE_TEMPLATES[selectedLanguage as keyof typeof CODE_TEMPLATES] || '');
      setExecutionResult(null);
    }
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 bg-white z-50 flex flex-col ${isFullscreen ? '' : 'top-20 left-80 right-4 bottom-4 rounded-lg shadow-2xl border'}`}>
      {/* Header */}
      <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Code className="h-5 w-5 text-primary" />
            <h3 className="font-medium">Code Editor</h3>
            <Badge variant="secondary" className="text-xs">Interview Mode</Badge>
          </div>
          
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map(lang => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFontSize(prev => Math.max(10, prev - 2))}
            disabled={fontSize <= 10}
          >
            A-
          </Button>
          <span className="text-sm text-gray-600">{fontSize}px</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFontSize(prev => Math.min(24, prev + 2))}
            disabled={fontSize >= 24}
          >
            A+
          </Button>
          
          <Separator orientation="vertical" className="h-6" />
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          
          <Button variant="outline" size="sm" onClick={onClose}>
            ×
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Editor Panel */}
        <div className="flex-1 flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start p-1 h-auto bg-gray-100">
              <TabsTrigger value="editor" className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Editor</span>
              </TabsTrigger>
              <TabsTrigger value="output" className="flex items-center space-x-2">
                <Terminal className="h-4 w-4" />
                <span>Output</span>
                {executionResult && (
                  <Badge variant={executionResult.error ? "destructive" : "default"} className="text-xs ml-1">
                    {executionResult.error ? 'Error' : 'Success'}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="tests" className="flex items-center space-x-2">
                <Check className="h-4 w-4" />
                <span>Test Cases</span>
                {executionResult && (
                  <Badge variant="outline" className="text-xs ml-1">
                    {executionResult.testsPassed}/{executionResult.totalTests}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="editor" className="flex-1 p-0 m-0">
              <div className="h-full flex flex-col">
                <div className="p-2 bg-gray-50 border-b flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={handleRunCode}
                      disabled={isRunning}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Play className="h-4 w-4 mr-1" />
                      {isRunning ? 'Running...' : 'Run Code'}
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleCopyCode}>
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleDownloadCode}>
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleResetCode}>
                      <RotateCcw className="h-4 w-4 mr-1" />
                      Reset
                    </Button>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    Lines: {code.split('\n').length} | Characters: {code.length}
                  </div>
                </div>
                
                <div className="flex-1 relative">
                  <Textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-full resize-none border-0 rounded-none font-mono focus:ring-0"
                    style={{ fontSize: `${fontSize}px` }}
                    placeholder="Start coding here..."
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="outline" className="text-xs">
                      {LANGUAGES.find(l => l.value === selectedLanguage)?.label}
                    </Badge>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="output" className="flex-1 p-4 m-0">
              <div className="h-full">
                {isRunning ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                      <p className="text-gray-600">Executing code...</p>
                    </div>
                  </div>
                ) : executionResult ? (
                  <div className="space-y-4">
                    {executionResult.error ? (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          <strong>Execution Error:</strong><br />
                          {executionResult.error}
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <Alert>
                        <Check className="h-4 w-4" />
                        <AlertDescription>
                          Code executed successfully!
                        </AlertDescription>
                      </Alert>
                    )}
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Output</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <pre className="bg-gray-100 p-3 rounded text-sm font-mono overflow-auto max-h-40">
                          {executionResult.output}
                        </pre>
                      </CardContent>
                    </Card>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="text-sm text-gray-600">Execution Time</div>
                          <div className="text-xl font-medium">{executionResult.executionTime.toFixed(0)}ms</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4">
                          <div className="text-sm text-gray-600">Memory Usage</div>
                          <div className="text-xl font-medium">{executionResult.memoryUsage.toFixed(1)}MB</div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center">
                      <Terminal className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Run your code to see the output here</p>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="tests" className="flex-1 p-4 m-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Test Cases</h4>
                  {executionResult && (
                    <Badge variant={executionResult.testsPassed === executionResult.totalTests ? "default" : "destructive"}>
                      {executionResult.testsPassed}/{executionResult.totalTests} Passed
                    </Badge>
                  )}
                </div>
                
                <ScrollArea className="h-96">
                  <div className="space-y-3">
                    {(TEST_CASES[selectedLanguage] || []).map((testCase, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium">Test Case {index + 1}</h5>
                          {executionResult && (
                            <Badge variant={index < executionResult.testsPassed ? "default" : "destructive"} className="text-xs">
                              {index < executionResult.testsPassed ? 'PASSED' : 'FAILED'}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{testCase.description}</p>
                        <div className="space-y-2">
                          <div>
                            <span className="text-xs font-medium text-gray-500">Input:</span>
                            <pre className="text-sm bg-gray-100 p-2 rounded mt-1">{testCase.input}</pre>
                          </div>
                          <div>
                            <span className="text-xs font-medium text-gray-500">Expected Output:</span>
                            <pre className="text-sm bg-gray-100 p-2 rounded mt-1">{testCase.expectedOutput}</pre>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="p-2 bg-gray-50 border-t text-xs text-gray-600 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span>Ready</span>
          <span>•</span>
          <span>Auto-save enabled</span>
          <span>•</span>
          <span>Shared with interviewer</span>
        </div>
        <div className="flex items-center space-x-4">
          <span>UTF-8</span>
          <span>•</span>
          <span>Ln {code.split('\n').length}, Col {code.length}</span>
        </div>
      </div>
    </div>
  );
}