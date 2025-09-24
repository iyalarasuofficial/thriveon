import React, { useState, useEffect } from 'react';
import { User, Target, TrendingUp, Users, BookOpen, Award, Calendar, BarChart3, Settings, Bell, Search, Filter, Plus, Eye, Edit, CheckCircle, AlertCircle, Clock, Star, Zap, Brain, UserCheck, ChevronRight, PieChart, Activity } from 'lucide-react';

const ThriveOnApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userData, setUserData] = useState({
    name: "John Doe",
    role: "Senior Developer",
    department: "Technology",
    performanceScore: 8.5,
    potentialScore: 7.8,
    completionRate: 75
  });

  const [idpData, setIdpData] = useState([
    {
      id: 1,
      skill: "Leadership",
      currentLevel: 6,
      targetLevel: 8,
      priority: "High",
      status: "In Progress",
      activities: ["Leadership Workshop", "Mentoring Assignment"],
      deadline: "2025-12-31",
      progress: 60
    },
    {
      id: 2,
      skill: "Data Analytics",
      currentLevel: 7,
      targetLevel: 9,
      priority: "Medium",
      status: "Not Started",
      activities: ["Advanced Analytics Course", "ML Project"],
      deadline: "2026-03-15",
      progress: 0
    },
    {
      id: 3,
      skill: "Communication",
      currentLevel: 8,
      targetLevel: 9,
      priority: "Low",
      status: "Completed",
      activities: ["Public Speaking Course"],
      deadline: "2025-06-30",
      progress: 100
    }
  ]);

  const Dashboard = () => (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Performance Score</p>
              <p className="text-3xl font-bold">{userData.performanceScore}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Potential Score</p>
              <p className="text-3xl font-bold">{userData.potentialScore}</p>
            </div>
            <Star className="w-8 h-8 text-green-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">IDP Completion</p>
              <p className="text-3xl font-bold">{userData.completionRate}%</p>
            </div>
            <CheckCircle className="w-8 h-8 text-purple-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">Active Goals</p>
              <p className="text-3xl font-bold">{idpData.filter(item => item.status === 'In Progress').length}</p>
            </div>
            <Target className="w-8 h-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* 9-Box Matrix */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <PieChart className="mr-3 text-blue-500" />
          9-Box Performance-Potential Matrix
        </h2>
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          {Array.from({length: 9}, (_, i) => {
            const row = Math.floor(i / 3);
            const col = i % 3;
            const isUserPosition = row === 1 && col === 2; // High performance, medium-high potential
            
            return (
              <div
                key={i}
                className={`w-20 h-20 border-2 flex items-center justify-center rounded-lg ${
                  isUserPosition 
                    ? 'bg-blue-500 text-white border-blue-600 shadow-lg' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                {isUserPosition && <User className="w-6 h-6" />}
              </div>
            );
          })}
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">Your Position: High Performer with Strong Potential</p>
          <p className="text-xs text-gray-500">Performance: {userData.performanceScore} | Potential: {userData.potentialScore}</p>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4 flex items-center">
          <Activity className="mr-3 text-green-500" />
          Recent IDP Activities
        </h2>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-green-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
            <span>Completed "Public Speaking Course" - Communication skill</span>
          </div>
          <div className="flex items-center p-3 bg-blue-50 rounded-lg">
            <Clock className="w-5 h-5 text-blue-500 mr-3" />
            <span>Started "Leadership Workshop" - Leadership skill</span>
          </div>
          <div className="flex items-center p-3 bg-orange-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-orange-500 mr-3" />
            <span>Upcoming "Advanced Analytics Course" - Data Analytics skill</span>
          </div>
        </div>
      </div>
    </div>
  );

  const IDPOverview = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Individual Development Plan</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add New Goal
        </button>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Overall Progress</h3>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-blue-500 h-3 rounded-full" style={{width: `${userData.completionRate}%`}}></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">{userData.completionRate}% Complete</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Active Goals</h3>
          <p className="text-3xl font-bold text-blue-500">
            {idpData.filter(item => item.status === 'In Progress').length}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Completed Goals</h3>
          <p className="text-3xl font-bold text-green-500">
            {idpData.filter(item => item.status === 'Completed').length}
          </p>
        </div>
      </div>

      {/* IDP Goals */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">Development Goals</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {idpData.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <Brain className="w-5 h-5 text-blue-500 mr-2" />
                    <h3 className="text-lg font-semibold">{item.skill}</h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      item.priority === 'High' ? 'bg-red-100 text-red-800' :
                      item.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {item.priority} Priority
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      item.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-sm text-gray-600">Current Level: {item.currentLevel}/10</p>
                    <p className="text-sm text-gray-600">Target Level: {item.targetLevel}/10</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Deadline: {item.deadline}</p>
                    <p className="text-sm text-gray-600">Progress: {item.progress}%</p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        item.progress === 100 ? 'bg-green-500' : 
                        item.progress > 50 ? 'bg-blue-500' : 'bg-orange-500'
                      }`}
                      style={{width: `${item.progress}%`}}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Activities:</p>
                  <div className="flex flex-wrap gap-2">
                    {item.activities.map((activity, index) => (
                      <span key={index} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2 mt-4">
                  <button className="flex items-center text-blue-500 hover:text-blue-700 text-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </button>
                  <button className="flex items-center text-green-500 hover:text-green-700 text-sm">
                    <Edit className="w-4 h-4 mr-1" />
                    Update Progress
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const AIRecommendations = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Brain className="mr-3 text-purple-500" />
          AI-Powered Recommendations
        </h1>
        <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center">
          <Zap className="w-4 h-4 mr-2" />
          Generate New Recommendations
        </button>
      </div>

      {/* Smart Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white">
          <h3 className="text-lg font-semibold mb-2">🎯 Next Best Action</h3>
          <p className="text-sm mb-4">Based on your 9-Box position and current progress</p>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <p className="font-medium">Focus on "Leadership Workshop"</p>
            <p className="text-sm text-purple-100">Complete this by next month to accelerate your leadership journey</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
          <h3 className="text-lg font-semibold mb-2">🚀 Career Acceleration</h3>
          <p className="text-sm mb-4">Predicted impact of completing current IDP</p>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <p className="font-medium">87% promotion readiness</p>
            <p className="text-sm text-blue-100">Estimated timeline: 6-8 months</p>
          </div>
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">Personalized Learning Recommendations</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="border border-green-200 bg-green-50 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <h3 className="font-semibold text-green-800">Advanced Leadership Certification</h3>
                    <span className="ml-2 bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Recommended</span>
                  </div>
                  <p className="text-sm text-green-700 mb-2">
                    Perfect match for your leadership development goal. This certification aligns with your high performance rating.
                  </p>
                  <div className="flex items-center text-sm text-green-600">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>Duration: 3 months | Match Score: 95%</span>
                  </div>
                </div>
                <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm">
                  Add to IDP
                </button>
              </div>
            </div>

            <div className="border border-blue-200 bg-blue-50 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <BookOpen className="w-5 h-5 text-blue-500 mr-2" />
                    <h3 className="font-semibold text-blue-800">Machine Learning for Business Leaders</h3>
                    <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">High Impact</span>
                  </div>
                  <p className="text-sm text-blue-700 mb-2">
                    Enhance your data analytics skills while building leadership capabilities. Ideal for your role progression.
                  </p>
                  <div className="flex items-center text-sm text-blue-600">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>Duration: 2 months | Match Score: 88%</span>
                  </div>
                </div>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm">
                  Add to IDP
                </button>
              </div>
            </div>

            <div className="border border-orange-200 bg-orange-50 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <Users className="w-5 h-5 text-orange-500 mr-2" />
                    <h3 className="font-semibold text-orange-800">Cross-Department Mentoring Program</h3>
                    <span className="ml-2 bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">Internal</span>
                  </div>
                  <p className="text-sm text-orange-700 mb-2">
                    Mentor junior developers while building your leadership experience. Available internal opportunity.
                  </p>
                  <div className="flex items-center text-sm text-orange-600">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>Duration: 6 months | Match Score: 82%</span>
                  </div>
                </div>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded text-sm">
                  Add to IDP
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">AI-Generated Insights</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Strengths Analysis</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm">High technical competency</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm">Strong problem-solving skills</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm">Excellent communication abilities</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Growth Opportunities</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                  <span className="text-sm">Leadership experience needed</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                  <span className="text-sm">Strategic thinking development</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                  <span className="text-sm">Cross-functional collaboration</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const Analytics = () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 flex items-center">
        <BarChart3 className="mr-3 text-blue-500" />
        Analytics & Progress Tracking
      </h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Skill Development Rate</h3>
          <p className="text-2xl font-bold text-blue-500">+15%</p>
          <p className="text-xs text-gray-400">vs last quarter</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Learning Hours</h3>
          <p className="text-2xl font-bold text-green-500">42h</p>
          <p className="text-xs text-gray-400">this month</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Goal Achievement</h3>
          <p className="text-2xl font-bold text-purple-500">75%</p>
          <p className="text-xs text-gray-400">on track</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Competency Score</h3>
          <p className="text-2xl font-bold text-orange-500">8.2</p>
          <p className="text-xs text-gray-400">out of 10</p>
        </div>
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Skill Progress Over Time</h2>
          <div className="space-y-4">
            {idpData.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{item.skill}</span>
                  <span>{item.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{width: `${item.progress}%`}}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4">Competency Radar</h2>
          <div className="flex items-center justify-center h-48">
            <div className="text-center">
              <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">8.2</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">Overall Competency Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analytics */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">Detailed Progress Analytics</h2>
        </div>
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Skill</th>
                  <th className="text-left py-3">Current Level</th>
                  <th className="text-left py-3">Target Level</th>
                  <th className="text-left py-3">Progress</th>
                  <th className="text-left py-3">Time Invested</th>
                  <th className="text-left py-3">Projected Completion</th>
                </tr>
              </thead>
              <tbody>
                {idpData.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 font-medium">{item.skill}</td>
                    <td className="py-3">{item.currentLevel}/10</td>
                    <td className="py-3">{item.targetLevel}/10</td>
                    <td className="py-3">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full"
                            style={{width: `${item.progress}%`}}
                          ></div>
                        </div>
                        <span className="text-sm">{item.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3">
                      {index === 0 ? '24h' : index === 1 ? '8h' : '16h'}
                    </td>
                    <td className="py-3">{item.deadline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="flex items-center mr-8">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-10 h-10 rounded-lg flex items-center justify-center mr-3">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ThriveOn
                </h1>
              </div>
              <nav className="hidden md:flex space-x-8">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    activeTab === 'dashboard' 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('idp')}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    activeTab === 'idp' 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  My IDP
                </button>
                <button
                  onClick={() => setActiveTab('recommendations')}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    activeTab === 'recommendations' 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  AI Recommendations
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    activeTab === 'analytics' 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Analytics
                </button>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Bell className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">{userData.name}</p>
                  <p className="text-xs text-gray-500">{userData.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'idp' && <IDPOverview />}
        {activeTab === 'recommendations' && <AIRecommendations />}
        {activeTab === 'analytics' && <Analytics />}
      </main>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="grid grid-cols-4 py-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center py-2 ${
              activeTab === 'dashboard' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <BarChart3 className="w-5 h-5 mb-1" />
            <span className="text-xs">Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('idp')}
            className={`flex flex-col items-center py-2 ${
              activeTab === 'idp' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Target className="w-5 h-5 mb-1" />
            <span className="text-xs">My IDP</span>
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`flex flex-col items-center py-2 ${
              activeTab === 'recommendations' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Brain className="w-5 h-5 mb-1" />
            <span className="text-xs">AI Recs</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex flex-col items-center py-2 ${
              activeTab === 'analytics' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Activity className="w-5 h-5 mb-1" />
            <span className="text-xs">Analytics</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThriveOnApp;