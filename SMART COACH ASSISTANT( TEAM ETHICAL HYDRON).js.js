<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Coach Assistant</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <!-- NEW: Import Google Font "Poppins" -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    
    <style>
        /* NEW: Apply Poppins font to the entire app */
        body {
            font-family: 'Poppins', sans-serif;
        }

        /* NEW: Dark Mode Scrollbar */
        #page-plan-content::-webkit-scrollbar, #chatMessages::-webkit-scrollbar, .dashboard-scroll::-webkit-scrollbar, .coach-slider::-webkit-scrollbar { 
            width: 8px; height: 8px;
        }
        #page-plan-content::-webkit-scrollbar-thumb, #chatMessages::-webkit-scrollbar-thumb, .dashboard-scroll::-webkit-scrollbar-thumb, .coach-slider::-webkit-scrollbar-thumb { 
            background-color: #10b981; /* Emerald 500 */
            border-radius: 4px; 
        }
        #page-plan-content::-webkit-scrollbar-track, #chatMessages::-webkit-scrollbar-track, .dashboard-scroll::-webkit-scrollbar-track, .coach-slider::-webkit-scrollbar-track { 
            background: #1f2937; /* Gray 800 */
        }
        
        /* General styling and animations */
        .page-content { animation: fadeIn 0.3s ease-in-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .button-loading .spinner { display: inline-block; animation: spin 1s linear infinite; }
        .button-loading .button-text { display: none; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        
        /* Custom hero background for the Enter Interface */
        .hero-bg {
            background-image: url('https://placehold.co/1200x800/111827/ffffff?text=AI+Performance'); /* Darker placeholder */
            background-size: cover;
            background-position: center;
        }
    </style>
</head>
<!-- NEW: Dark Mode body classes -->
<body class="bg-gray-900 font-sans antialiased text-gray-200">

    <!-- FLOW CONTAINER (Holds Enter and Login Screens) -->
    <div id="flowContainer" class="fixed inset-0 z-50 flex">
        
        <!-- 1. ENTER INTERFACE (Splash/Landing Page) - Dark Mode -->
        <div id="enterContainer" class="hero-bg w-full flex items-center justify-center transition-opacity duration-500">
            <!-- NEW: Darker overlay, Emerald accent border -->
            <div class="bg-black bg-opacity-70 p-12 md:p-16 rounded-3xl shadow-2xl max-w-2xl text-center border-4 border-emerald-500">
                <div class="flex justify-center mb-6">
                    <!-- NEW: Emerald accent -->
                    <span class="inline-block p-4 bg-emerald-600 rounded-full"><i data-lucide="activity" class="w-10 h-10 text-white"></i></span>
                </div>
                <h1 class="text-6xl md:text-7xl font-extrabold text-white leading-tight">
                    Level Up Your Game.
                </h1>
                <!-- NEW: Emerald accent text -->
                <p class="text-emerald-200 text-xl mt-4 mb-8 font-light">
                    Transform your performance with personalized AI insights and dedicated coaching.
                </p>
                <!-- NEW: Emerald button - REMOVED onclick -->
                <button id="getStartedBtn"
                        class="px-10 py-4 bg-emerald-600 text-white text-xl font-bold rounded-xl shadow-lg hover:bg-emerald-700 transition duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-emerald-500 focus:ring-opacity-50">
                    Get Started
                </button>
            </div>
        </div>

        <!-- 2. LOGIN SCREEN (Initially hidden) - Dark Mode -->
        <div id="loginContainer" class="absolute inset-0 z-50 hidden opacity-0 flex transition-opacity duration-500">
            <!-- NEW: Dark left side -->
            <div class="w-full lg:w-1/2 bg-gray-800 flex flex-col items-center justify-center p-8 md:p-12">
                <div class="w-full max-w-md">
                    <div class="text-center">
                        <div class="flex justify-center mb-4">
                            <!-- NEW: Emerald accent -->
                            <span class="inline-block p-4 bg-emerald-200 rounded-full"><i data-lucide="activity" class="w-12 h-12 text-emerald-800"></i></span>
                        </div>
                        <!-- NEW: Emerald accent -->
                        <h2 class="text-4xl font-extrabold text-emerald-400">Smart Coach Assistant</h2>
                        <p class="text-gray-400 mt-2">Sign in to access your personalized training.</p>
                    </div>
                    <form class="mt-10 space-y-6">
                        <div>
                            <label for="email" class="block text-sm font-semibold text-gray-300">Email Address</label>
                            <!-- NEW: Dark inputs -->
                            <input type="email" id="email" value="athlete@ethicalhydron.com" class="mt-1 block w-full p-4 bg-gray-700 border border-gray-600 text-white rounded-xl shadow-sm focus:ring-emerald-500 focus:border-emerald-500 text-lg">
                        </div>
                        <div>
                            <label for="password" class="block text-sm font-semibold text-gray-300">Password</label>
                            <div class="relative mt-1">
                                <!-- NEW: Dark inputs -->
                                <input type="password" id="password" value="************" class="block w-full p-4 bg-gray-700 border border-gray-600 text-white rounded-xl shadow-sm focus:ring-emerald-500 focus:border-emerald-500 text-lg pr-12">
                                <!-- REMOVED onclick -->
                                <button type="button" id="togglePasswordBtn"
                                        class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-emerald-400 transition duration-150">
                                    <i data-lucide="eye" id="passwordIcon" class="w-6 h-6"></i>
                                </button>
                            </div>
                        </div>
                        <div>
                            <!-- NEW: Emerald button - REMOVED onclick -->
                            <button typea="button" id="loginButton"
                                    class="w-full flex justify-center py-4 px-6 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-300">
                                <span class="button-text">Sign In</span>
                                <span class="spinner hidden w-6 h-6 border-4 border-t-white border-emerald-300 rounded-full"></span>
                            </button>
                        </div>
                    </form>
                    <!-- UPDATED: Team name confirmed -->
                    <p class="text-center text-xs text-gray-500 mt-12">&copy; 2025 ETHICAL HYDRON TEAM. All rights reserved.</p>
                </div>
            </div>
            <!-- NEW: Darker image overlay -->
            <div class="hidden lg:block lg:w-1/2 bg-gray-900 bg-cover bg-center"
                 style="background-image: url('http://googleusercontent.com/image_collection/image_retrieval/13415895308660528502');">
                <div class="h-full w-full bg-black bg-opacity-40"></div>
            </div>
        </div>
    </div>

    <!-- 3. MAIN APPLICATION CONTAINER - Dark Mode -->
    <div id="mainApp" class="hidden min-h-screen flex">

        <!-- Sidebar Navigation - Dark Mode -->
        <aside class="w-64 bg-gray-800 shadow-xl flex flex-col p-4 border-r border-gray-700">
            <div class="mb-8 p-2 flex items-center justify-center">
                <!-- NEW: Emerald accent -->
                <span class="inline-block p-2 bg-emerald-200 rounded-full mr-3">
                     <i data-lucide="activity" class="w-6 h-6 text-emerald-800"></i>
                </span>
                <h2 class="text-xl font-bold text-emerald-400">SMART COACH AI</h2>
            </div>
            <nav class="space-y-2 flex-grow" id="main-nav">
                <!-- NEW: Dark nav links - ADDED data-page attribute and REMOVED onclick -->
                <a href="#" id="nav-overview" data-page="overview"
                   class="flex items-center p-3 rounded-xl text-lg font-medium bg-emerald-900 text-emerald-300 hover:bg-gray-700 transition duration-150 active-nav-link">
                    <i data-lucide="layout-grid" class="w-6 h-6 mr-3"></i>Overview
                </a>
                <a href="#" id="nav-plan" data-page="plan"
                   class="flex items-center p-3 rounded-xl text-lg font-medium text-gray-400 hover:bg-gray-700 transition duration-150">
                    <i data-lucide="calendar-check" class="w-6 h-6 mr-3"></i>Training Plan
                </a>
                <a href="#" id="nav-tracker" data-page="tracker"
                   class="flex items-center p-3 rounded-xl text-lg font-medium text-gray-400 hover:bg-gray-700 transition duration-150">
                    <i data-lucide="bar-chart-3" class="w-6 h-6 mr-3"></i>Readiness Tracker
                </a>
                <a href="#" id="nav-coaches" data-page="coaches"
                   class="flex items-center p-3 rounded-xl text-lg font-medium text-gray-400 hover:bg-gray-700 transition duration-150">
                    <i data-lucide="users" class="w-6 h-6 mr-3"></i>Coaches
                </a>
                <a href="#" id="nav-chat" data-page="chat"
                   class="flex items-center p-3 rounded-xl text-lg font-medium text-gray-400 hover:bg-gray-700 transition duration-150">
                    <i data-lucide="message-square" class="w-6 h-6 mr-3"></i>Smart Coach Q&A
                </a>

                <div class="pt-4 mt-4 border-t border-gray-700">
                    <h3 class="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Metrics</h3>
                    <a href="#" id="nav-stamina" data-page="stamina"
                       class="flex items-center p-3 mt-2 rounded-xl text-lg font-medium text-gray-400 hover:bg-gray-700 transition duration-150">
                        <i data-lucide="heart-pulse" class="w-6 h-6 mr-3"></i>Stamina (HRV)
                    </a>
                    <a href="#" id="nav-speed" data-page="speed"
                       class="flex items-center p-3 rounded-xl text-lg font-medium text-gray-400 hover:bg-gray-700 transition duration-150">
                        <i data-lucide="wind" class="w-6 h-6 mr-3"></i>Speed (GPS)
                    </a>
                </div>
            </nav>
            <!-- UPDATED: Added "About Us" link - REMOVED onclick -->
            <div class="mt-4 pt-4 border-t border-gray-700 space-y-2">
                <a href="#" id="nav-about"
                   class="flex items-center p-3 rounded-xl text-lg font-medium text-gray-400 hover:bg-gray-700 transition duration-150">
                    <i data-lucide="info" class="w-6 h-6 mr-3"></i>About Us
                </a>
                <!-- NEW: Dark profile section - REMOVED onclick -->
                <a href="#" id="nav-profile" class="flex items-center p-3 bg-gray-700 rounded-xl hover:bg-gray-600">
                    <div class="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-800 font-bold">A</div>
                    <div class="ml-3 text-sm">
                        <p class="font-semibold text-gray-200 truncate">Athlete User</p>
                        <p id="currentUserIdDisplay" class="text-xs text-gray-400 truncate">Loading ID...</p>
                    </div>
                </a>
            </div>
        </aside>

        <!-- Main Content Area - Dark Mode -->
        <div id="contentArea" class="flex-grow flex flex-col">
            <!-- NEW: Dark header -->
            <header class="bg-gray-800 shadow-md p-4 flex items-center justify-between border-b border-gray-700">
                <h1 id="pageTitle" class="text-2xl font-semibold text-emerald-400">Overview</h1>
                <div class="flex items-center space-x-4">
                    <span class="text-sm text-gray-400">Last Synced: <span id="lastSynced">--</span></span>
                </div>
            </header>

            <!-- Dynamic Page Content - NEW: Increased padding p-8 -->
            <main class="flex-grow p-8 overflow-y-auto dashboard-scroll">
                <!-- Page: Overview - Dark Mode -->
                <div id="page-overview" class="page-content">
                    <h2 class="text-3xl font-bold text-gray-100 mb-6">Welcome back, Athlete.</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        <!-- Today's Focus Widget - NEW: Emerald accent - REMOVED onclick -->
                        <div class="bg-emerald-700 text-white p-6 rounded-2xl shadow-lg col-span-1 md:col-span-2">
                            <h3 class="text-lg font-semibold text-emerald-100">Today's Focus</h3>
                            <p class="text-3xl font-extrabold mt-2">Day 1: Maximum Endurance</p>
                            <p class="text-emerald-200 mt-2">Goal: Increase Vo2 Max and stamina.</p>
                            <button id="viewPlanBtn" class="mt-4 bg-emerald-400 text-emerald-900 font-bold py-2 px-4 rounded-lg hover:bg-emerald-300 transition duration-200">View Full Plan</button>
                        </div>
                        <!-- Latest Readiness Widget - NEW: Dark bg, Emerald accent - REMOVED onclick -->
                        <div class="bg-gray-800 p-6 rounded-2xl shadow-lg">
                            <h3 class="text-lg font-semibold text-gray-400">Latest Readiness</h3>
                            <p id="dashboard-readiness-score" class="text-6xl font-extrabold text-emerald-400 mt-3">--/10</p>
                            <p id="dashboard-readiness-note" class="text-gray-300 mt-2 italic truncate">"Loading..."</p>
                            <button id="logScoreDashboardBtn" class="mt-3 text-emerald-500 hover:text-emerald-400 font-semibold text-sm">Log Today's Score</button>
                        </div>
                        <!-- Weekly Progress Widget - NEW: Dark bg, Emerald accent -->
                        <div class="bg-gray-800 p-6 rounded-2xl shadow-lg">
                            <h3 class="text-lg font-semibold text-gray-400 mb-4">Weekly Progress</h3>
                            <div class="flex items-end justify-between h-32 space-x-2">
                                <div class="w-full bg-gray-700 rounded-t-lg" style="height: 60%"><span class="text-xs text-gray-400 block text-center p-1">Wk 1</span></div>
                                <div class="w-full bg-gray-700 rounded-t-lg" style="height: 80%"><span class="text-xs text-gray-400 block text-center p-1">Wk 2</span></div>
                                <div class="w-full bg-gray-700 rounded-t-lg" style="height: 70%"><span class="text-xs text-gray-400 block text-center p-1">Wk 3</span></div>
                                <div class="w-full bg-emerald-500 rounded-t-lg" style="height: 90%"><span class="text-xs text-white block text-center p-1">Wk 4</span></div>
                            </div>
                        </div>

                        <!-- Coach Performance Slider - NEW: Dark bg, Emerald accent -->
                        <div class="bg-gray-800 p-6 rounded-2xl shadow-lg col-span-1 md:col-span-2 lg:col-span-4">
                            <h3 class="text-lg font-semibold text-gray-400 mb-4">Coach Performance & Availability</h3>
                            <div class="flex space-x-4 overflow-x-auto pb-2 coach-slider">
                                <div id="dashboard-coach-slider" class="flex space-x-4">
                                    <!-- JS will populate this area (styles updated in JS) -->
                                </div>
                            </div>
                        </div>

                        <!-- Stamina (HRV) Widget - NEW: Dark bg -->
                        <div class="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center">
                            <i data-lucide="heart-pulse" class="w-16 h-16 text-red-500"></i>
                            <div class="ml-4">
                                <h3 class="text-lg font-semibold text-gray-400">Stamina (HRV)</h3>
                                <p class="text-3xl font-bold text-gray-100 mt-1">72<span class="text-base font-medium">ms</span></p>
                                <p class="text-sm text-green-500 font-semibold">+4% vs last week</p>
                            </div>
                        </div>
                        <!-- Speed (GPS) Widget - NEW: Dark bg -->
                        <div class="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center">
                            <i data-lucide="wind" class="w-16 h-16 text-blue-500"></i>
                            <div class="ml-4">
                                <h3 class="text-lg font-semibold text-gray-400">Top Speed (GPS)</h3>
                                <p class="text-3xl font-bold text-gray-100 mt-1">21.4<span class="text-base font-medium">mph</span></p>
                            </div>
                        </div>
                        <!-- Coach Q&A Widget - NEW: Dark bg, Emerald button - REMOVED onclick -->
                        <div class="bg-gray-800 p-6 rounded-2xl shadow-lg col-span-1 md:col-span-2">
                            <h3 class="text-lg font-semibold text-gray-400">Smart Coach Q&A</h3>
                            <p class="text-xl font-medium text-gray-200 mt-2">"I'm here to help. Ask me about fatigue, nutrition, or drill modifications."</p>
                            <button id="askCoachBtn" class="mt-4 bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-emerald-700 transition duration-200">Ask Coach</button>
                        </div>
                    </div>
                </div>

                <!-- Page: Training Plan - Dark Mode -->
                <div id="page-plan" class="page-content hidden space-y-6">
                    <div class="bg-gray-800 rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
                        <h2 class="text-xl font-bold p-4 bg-gray-900 border-b border-gray-700 text-emerald-400">4-Week Performance Enhancement Program</h2>
                        <div id="page-plan-content" class="p-6 space-y-6 overflow-y-auto flex-grow">
                            <!-- JS will populate this area (styles updated in JS) -->
                        </div>
                    </div>
                </div>

                <!-- Page: Readiness Tracker - Dark Mode -->
                <div id="page-tracker" class="page-content hidden">
                    <div class="max-w-xl mx-auto bg-gray-800 rounded-xl shadow-lg p-8 space-y-6">
                        <h3 class="text-2xl font-bold text-emerald-400 border-b border-gray-700 pb-3 mb-4">Weekly Readiness & Progress Log</h3>
                        <div id="readinessDisplay" class="mb-4 space-y-3 p-4 bg-gray-700 rounded-lg border border-gray-600">
                            <p class="text-sm text-gray-400">Loading logged scores...</p>
                        </div>
                        <label for="readinessScore" class="block text-sm font-semibold text-gray-300">1. Readiness Score (1-10)</label>
                        <input type="number" id="readinessScore" min="1" max="10" placeholder="e.g., 8 (How physically/mentally ready you feel)"
                               class="w-full p-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition duration-150">
                        <label for="disciplineCheck" class="block text-sm font-semibold text-gray-300 mt-4">2. Discipline Check / Key Takeaway</label>
                        <textarea id="disciplineCheck" rows="3" placeholder="Did you adhere to rest strategies? What specific aspect improved this week?"
                                  class="w-full p-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition duration-150"></textarea>
                        <!-- REMOVED onclick -->
                        <button id="logScoreBtn"
                                class="w-full bg-emerald-600 text-white py-3 px-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition duration-300 shadow-md disabled:bg-emerald-400">
                            Log Progress to Firestore
                        </button>
                        <p id="scoreMessage" class="text-sm text-green-500 mt-2 h-4 text-center"></p>
                    </div>
                </div>

                <!-- Page: Smart Coach Q&A - Dark Mode -->
                <div id="page-chat" class="page-content hidden">
                    <div class="max-w-3xl mx-auto bg-gray-800 rounded-xl shadow-lg flex flex-col h-[70vh]">
                        <h3 class="text-xl font-bold p-4 border-b border-gray-700 text-emerald-400 bg-gray-900 rounded-t-xl">Smart Coach Q&A</h3>
                        <div id="chatMessages" class="flex-grow p-4 space-y-4 overflow-y-auto">
                            <!-- JS will populate this area (styles updated in JS) -->
                        </div>
                        <div class="p-4 border-t border-gray-700 flex space-x-2">
                            <input type="text" id="chatInput" placeholder="Ask your coach..."
                                   class="flex-grow p-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-emerald-500 focus:border-emerald-500">
                            <!-- REMOVED onclick -->
                            <button id="sendMessageBtn"
                                    class="bg-emerald-600 text-white p-3 rounded-lg hover:bg-emerald-700 transition duration-300 shadow-md">
                                <i data-lucide="send" class="w-5 h-5"></i>
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- NEW COACHES PAGE - Dark Mode -->
                <div id="page-coaches" class="page-content hidden">
                    <h2 class="text-3xl font-bold text-gray-100 mb-6">Meet Your Coaches</h2>
                    <p class="text-lg text-gray-400 mb-6">Our team of specialists is here to support your journey. (This list can be expanded to 30+ coaches).</p>
                    <div id="coach-list-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- Coach cards will be injected by JS (styles updated in JS) -->
                    </div>
                </div>
                
                <!-- NEW: ABOUT US PAGE -->
                <div id="page-about" class="page-content hidden">
                    <div class="max-w-3xl mx-auto bg-gray-800 rounded-xl shadow-lg p-8 space-y-6">
                        <h3 class="text-3xl font-bold text-emerald-400 border-b border-gray-700 pb-3 mb-4">About SMART COACH AI</h3>
                        
                        <h4 class="text-2xl font-semibold text-gray-100">Our Mission</h4>
                        <p class="text-gray-300 leading-relaxed">
                            The Smart Coach Assistant is a modern innovation using Artificial Intelligence (AI) and the Internet of Things (IoT) to enhance sports training and performance. We provide data-driven, personalized insights to revolutionize coaching and help athletes reach their peak.
                        </p>
                        
                        <h4 class="text-2xl font-semibold text-gray-100 mt-4">Our Team</h4>
                        <div class="p-4 bg-gray-700 rounded-lg border border-gray-600">
                            <p class="text-lg text-gray-300">
                                <strong>Team Name:</strong>
                                <span class="text-emerald-400 font-bold ml-2">ETHICAL HYDRON TEAM</span>
                            </p>
                            <p class="text-lg text-gray-300 mt-2">
                                <strong>Founder:</strong>
                                <span class="text-emerald-400 font-bold ml-2">AK SINGH AND TEAM</span>
                            </p>
                        </div>
                    </div>
                </div>


                <!-- Placeholder Pages - Dark Mode -->
                <div id="page-stamina" class="page-content hidden"><div class="max-w-xl mx-auto bg-gray-800 rounded-xl shadow-lg p-8"><h3 class="text-2xl font-bold text-emerald-400 border-b border-gray-700 pb-3 mb-4">Stamina (HRV) Metrics</h3><p class="text-gray-300">This page will integrate with smart jersey sensors to gather and analyze heart rate and exertion levels, providing critical insights for enhanced training performance and recovery.</p><div class="mt-6 h-64 bg-gray-700 rounded-xl flex items-center justify-center text-gray-500">Live HRV Data Chart Placeholder</div></div></div>
                <div id="page-speed" class="page-content hidden"><div class="max-w-xl mx-auto bg-gray-800 rounded-xl shadow-lg p-8"><h3 class="text-2xl font-bold text-emerald-400 border-b border-gray-700 pb-3 mb-4">Speed (GPS) Metrics</h3><p class="text-gray-300">This page will leverage GPS and accelerometer data to measure speed and movement tracking, providing crucial insights for athletes to optimize performance and enhance training outcomes.</p><div class="mt-6 h-64 bg-gray-700 rounded-xl flex items-center justify-center text-gray-500">Top Speed & Acceleration Chart Placeholder</div></div></div>
                <div id="page-profile" class="page-content hidden"><div class="max-w-xl mx-auto bg-gray-800 rounded-xl shadow-lg p-8 space-y-4"><h3 class="text-2xl font-bold text-emerald-400 border-b border-gray-700 pb-3 mb-4">Athlete Profile</h3><p class="text-gray-300">This section would display key profile information and system status.</p><div class="space-y-2 pt-4"><p class="font-semibold text-gray-200">Current Athlete ID:</p><code class="block bg-gray-700 p-2 rounded-lg text-sm truncate" id="profileUserIdDisplay">Loading...</code><p class="text-sm text-gray-500 pt-2">Your ID is used to securely link your data from smart devices and the tracker.</p></div></div></div>

            </main>
        </div>
    </div>

    <script type="module">
        // Import all required Firebase modules
        import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
        import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
        import { getFirestore, doc, setDoc, collection, onSnapshot, query, serverTimestamp, setLogLevel } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

        /**
         * The main App object acts as the central module.
         */
        const App = {
            // --- STATE MANAGEMENT & FIREBASE CONFIG ---
            State: {
                db: null,
                auth: null,
                userId: null,
                isAuthReady: false,
                currentPage: 'overview',
                
                appId: typeof __app_id !== 'undefined' ? __app_id : 'default-app-id',
                firebaseConfig: JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}'),
                initialAuthToken: typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null,
                
                coachAnswers: {
                    "I feel too tired today.": "Fatigue is expected at this intensity. Check your Readiness Score. If it's below 5, shift today's session to Active Recovery and resume tomorrow. Smart training is about consistency, not single-day heroics.",
                    "How can I make the agility drills tougher?": "Add a small cognitive load. Try performing the drill while holding a ball, or have a partner call out colors for you to touch instead of running preset patterns.",
                    "What should I eat before the endurance test?": "Focus on easily digestible, low-fiber carbohydrates (e.g., a banana or oatmeal) 60-90 minutes prior, and. ensure you've been well-hydrated for 24 hours.",
                    "default": "That’s a great question! I am designed to help with specific training and recovery questions (e.g., 'I feel too tired today'). Try rephrasing or asking one of the provided example questions."
                },
            },

            // --- DATA & FIREBASE HANDLER MODULE ---
            Data: {
                getDataCollectionPath: (uid) => {
                    return `artifacts/${App.State.appId}/users/${uid}/training_data`;
                },

                handleLogin: async () => {
                    const loginButton = document.getElementById('loginButton');
                    loginButton.classList.add('button-loading');
                    loginButton.disabled = true;

                    try {
                        const app = initializeApp(App.State.firebaseConfig);
                        App.State.db = getFirestore(app);
                        App.State.auth = getAuth(app);
                        
                        setLogLevel('error'); 

                        if (App.State.initialAuthToken) {
                            await signInWithCustomToken(App.State.auth, App.State.initialAuthToken);
                        } else {
                            await signInAnonymously(App.State.auth);
                        }

                        onAuthStateChanged(App.State.auth, (user) => {
                            if (user) {
                                App.State.userId = user.uid;
                            } else {
                                App.State.userId = crypto.randomUUID();
                            }
                            App.State.isAuthReady = true;
                            App.UI.showMainApp();
                            App.Data.setupDataListeners();
                        });

                    } catch (error) {
                        console.error("Firebase initialization failed:", error);
                        loginButton.classList.remove('button-loading');
                        loginButton.disabled = false;
                    }
                },

                setupDataListeners: () => {
                    const { db, userId } = App.State;
                    if (!db || !userId) return;

                    const path = App.Data.getDataCollectionPath(userId);
                    const q = query(collection(db, path)); // Removed orderBy to avoid index errors
                    
                    onSnapshot(q, (snapshot) => {
                        const scores = [];
                        snapshot.forEach((doc) => {
                            scores.push({ id: doc.id, ...doc.data() });
                        });
                        
                        // Sort in-memory
                        scores.sort((a, b) => (b.timestamp?.toDate() || 0) - (a.timestamp?.toDate() || 0));

                        App.UI.renderReadinessScores(scores);
                        App.UI.updateDashboardWidgets(scores);
                        document.getElementById('lastSynced').textContent = new Date().toLocaleTimeString();
                    }, (error) => {
                        console.error("Error listening to readiness data:", error);
                    });
                },

                logWeeklyScore: async () => {
                    const { db, userId, isAuthReady } = App.State;
                    if (!db || !userId || !isAuthReady) {
                        console.error("Database or User not ready.");
                        return;
                    }
                    
                    const scoreInput = document.getElementById('readinessScore');
                    const checkInput = document.getElementById('disciplineCheck');
                    const scoreMessage = document.getElementById('scoreMessage');

                    const score = parseInt(scoreInput.value);
                    const check = checkInput.value.trim();

                    if (score < 1 || score > 10 || !check) {
                        scoreMessage.textContent = 'Score (1-10) and notes are required.';
                        scoreMessage.classList.replace('text-green-500', 'text-red-500');
                        return;
                    }

                    try {
                        const weekNumber = App.Logic.getWeekNumber(new Date());
                        const docRef = doc(db, App.Data.getDataCollectionPath(userId), `score_${Date.now()}`);

                        await setDoc(docRef, {
                            readinessScore: score,
                            disciplineCheck: check,
                            week: weekNumber,
                            timestamp: serverTimestamp(),
                        });

                        scoreMessage.textContent = `Score for Week ${weekNumber} logged successfully!`;
                        scoreMessage.classList.replace('text-red-500', 'text-green-500');
                        scoreInput.value = '';
                        checkInput.value = '';
                        setTimeout(() => scoreMessage.textContent = '', 3000);
                        
                        App.UI.renderPage('overview', document.getElementById('nav-overview'));

                    } catch (e) {
                        console.error("Error logging score: ", e);
                        scoreMessage.textContent = 'Error saving data.';
                        scoreMessage.classList.replace('text-green-500', 'text-red-500');
                    }
                }
            },

            // --- UI RENDERER MODULE ---
            UI: {
                init: () => {
                    // --- ATTACH EVENT LISTENERS (NEW: Refactored from inline onclicks) ---
                    
                    // Flow/Login Listeners
                    document.getElementById('getStartedBtn')?.addEventListener('click', App.UI.showLoginScreen);
                    document.getElementById('togglePasswordBtn')?.addEventListener('click', App.UI.togglePasswordVisibility);
                    document.getElementById('loginButton')?.addEventListener('click', App.Data.handleLogin);

                    // Sidebar Navigation Listener (Delegation)
                    document.getElementById('main-nav')?.addEventListener('click', (e) => {
                        const link = e.target.closest('a');
                        const pageName = link?.getAttribute('data-page');
                        if (pageName) {
                            e.preventDefault();
                            App.UI.renderPage(pageName, link);
                        }
                    });

                    // Handle other static nav links outside main-nav
                    document.getElementById('nav-about')?.addEventListener('click', (e) => { e.preventDefault(); App.UI.renderPage('about', e.currentTarget); });
                    document.getElementById('nav-profile')?.addEventListener('click', (e) => { e.preventDefault(); App.UI.renderPage('profile', e.currentTarget); });

                    // Dashboard Listeners
                    document.getElementById('viewPlanBtn')?.addEventListener('click', (e) => { e.preventDefault(); App.UI.renderPage('plan', document.getElementById('nav-plan')); });
                    document.getElementById('logScoreDashboardBtn')?.addEventListener('click', (e) => { e.preventDefault(); App.UI.renderPage('tracker', document.getElementById('nav-tracker')); });
                    document.getElementById('askCoachBtn')?.addEventListener('click', (e) => { e.preventDefault(); App.UI.renderPage('chat', document.getElementById('nav-chat')); });
                    
                    // Tracker Listeners
                    document.getElementById('logScoreBtn')?.addEventListener('click', App.Data.logWeeklyScore);
                    
                    // Chat Listeners
                    const chatInput = document.getElementById('chatInput');
                    const sendMessageBtn = document.getElementById('sendMessageBtn');
                    
                    sendMessageBtn?.addEventListener('click', App.Logic.sendMessage);
                    chatInput?.addEventListener('keypress', (e) => {
                        if (e.key === 'Enter' && chatInput.value.trim()) {
                            e.preventDefault();
                            App.Logic.sendMessage();
                        }
                    });
                    
                    // --- END ATTACH EVENT LISTENERS ---

                    App.UI.renderTrainingPlan(App.Logic.trainingPlanMarkdown);
                    App.UI.renderCoachList(); // Renders the coaches page
                    App.UI.renderCoachSlider(); // Renders the dashboard slider
                    // Set default page, but don't click the element yet
                    App.UI.renderPage('overview', document.getElementById('nav-overview'));
                    document.getElementById('logScoreBtn').disabled = true;
                    if (typeof lucide !== 'undefined') { lucide.createIcons(); }
                },

                showLoginScreen: () => {
                    const enterContainer = document.getElementById('enterContainer');
                    const loginContainer = document.getElementById('loginContainer');
                    
                    enterContainer.classList.add('opacity-0');
                    
                    setTimeout(() => {
                        enterContainer.classList.add('hidden');
                        loginContainer.classList.remove('hidden');
                        setTimeout(() => {
                            loginContainer.classList.remove('opacity-0');
                            if (typeof lucide !== 'undefined') { lucide.createIcons(); }
                        }, 10);
                    }, 500);
                },

                showMainApp: () => {
                    const loginButton = document.getElementById('loginButton');
                    loginButton.classList.remove('button-loading');
                    loginButton.disabled = false;

                    document.getElementById('currentUserIdDisplay').textContent = `ID: ${App.State.userId.substring(0, 8)}...`;
                    document.getElementById('profileUserIdDisplay').textContent = App.State.userId;

                    const flowContainer = document.getElementById('flowContainer');
                    const loginContainer = document.getElementById('loginContainer');

                    loginContainer.classList.add('opacity-0');

                    setTimeout(() => {
                        flowContainer.classList.add('hidden');
                        document.getElementById('mainApp').classList.remove('hidden');
                        if (typeof lucide !== 'undefined') { lucide.createIcons(); }
                        document.getElementById('logScoreBtn').disabled = false;
                    }, 500);
                },

                togglePasswordVisibility: () => {
                    const passwordInput = document.getElementById('password');
                    const passwordIcon = document.getElementById('passwordIcon');

                    const isPassword = passwordInput.type === 'password';
                    passwordInput.type = isPassword ? 'text' : 'password';
                    passwordIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');

                    if (typeof lucide !== 'undefined') { lucide.createIcons(); }
                },

                renderPage: (pageName, clickedElement) => {
                    App.State.currentPage = pageName;
                    const pages = document.querySelectorAll('.page-content');
                    // Get all nav links (including profile and about for proper styling reset)
                    const navLinks = document.querySelectorAll('#main-nav a, #nav-profile, #nav-about');
                    const pageTitle = document.getElementById('pageTitle');
                    
                    pages.forEach(page => page.classList.add('hidden'));
                    
                    const targetPage = document.getElementById(`page-${pageName}`);
                    if (targetPage) {
                        targetPage.classList.remove('hidden');
                        // Use a fallback text if clickedElement is null (like initial load)
                        pageTitle.textContent = clickedElement ? (clickedElement.textContent.trim() || clickedElement.id.replace('nav-', '').replace('Btn', '')) : 'Overview';
                    }
                    
                    // NEW: Dark mode active link styles
                    navLinks.forEach(link => {
                        link.classList.remove('bg-emerald-900', 'text-emerald-300', 'font-bold');
                        link.classList.add('text-gray-400');
                    });

                    if (clickedElement) {
                        clickedElement.classList.add('bg-emerald-900', 'text-emerald-300', 'font-bold');
                        clickedElement.classList.remove('text-gray-400');
                    }
                },
                
                renderTrainingPlan: (markdown) => {
                    const contentDiv = document.getElementById('page-plan-content');
                    let html = App.Logic.convertMarkdownToHtml(markdown);
                    contentDiv.innerHTML = html;
                },

                // NEW: Dark mode coach slider (Requested Feature)
                renderCoachSlider: () => {
                    const sliderContainer = document.getElementById('dashboard-coach-slider');
                    if (!sliderContainer) return;
                    let html = '';
                    App.Logic.coachData.forEach(coach => {
                        // Card for the sliding performance bar
                        html += `
                            <div class="flex-shrink-0 w-48 text-center p-2">
                                <div class="w-16 h-16 bg-gray-700 rounded-full mx-auto flex items-center justify-center text-emerald-400 font-bold text-xl">${coach.initials}</div>
                                <p class="font-semibold text-gray-200 mt-2 truncate">${coach.name}</p>
                                <p class="text-xs text-gray-400">${coach.performance}% Success</p>
                                <div class="bg-gray-700 rounded-full h-2.5 mt-2" title="${coach.performance}% Performance Index">
                                    <div class="bg-emerald-600 h-2.5 rounded-full" style="width: ${coach.performance}%"></div>
                                </div>
                            </div>
                        `;
                    });
                    sliderContainer.innerHTML = html;
                },

                // NEW: Dark mode coach list (Requested Feature)
                renderCoachList: () => {
                    const listContainer = document.getElementById('coach-list-container');
                    if (!listContainer) return;
                    let html = '';
                    App.Logic.coachData.forEach(coach => {
                        // Card for the full coach profile
                        html += `
                            <div class="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 hover:border-emerald-500 transition duration-300">
                                <div class="flex items-center space-x-4">
                                    <div class="flex-shrink-0 w-16 h-16 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-800 font-bold text-2xl">${coach.initials}</div>
                                    <div>
                                        <h3 class="text-xl font-bold text-emerald-400">${coach.name}</h3>
                                        <p class="text-sm text-gray-400">${coach.title}</p>
                                    </div>
                                </div>
                                <p class="mt-4 text-gray-300"><strong>About:</strong> ${coach.about}</p>
                            </div>
                        `;
                    });
                    listContainer.innerHTML = html;
                },

                updateDashboardWidgets: (scores) => {
                    const scoreEl = document.getElementById('dashboard-readiness-score');
                    const noteEl = document.getElementById('dashboard-readiness-note');

                    if (scores.length > 0) {
                        const latestScore = scores[0]; 
                        scoreEl.textContent = `${latestScore.readinessScore}/10`;
                        noteEl.textContent = `"${latestScore.disciplineCheck || 'No reflection provided.'}"`;
                    } else {
                        scoreEl.textContent = '--/10';
                        noteEl.textContent = 'No scores logged yet.';
                    }
                },

                // NEW: Dark mode readiness scores
                renderReadinessScores: (scores) => {
                    const displayDiv = document.getElementById('readinessDisplay');
                    if (scores.length === 0) {
                        displayDiv.innerHTML = '<p class="text-sm text-gray-400">No scores logged yet. Start tracking your progress!</p>';
                        return;
                    }

                    let html = '<p class="text-lg font-semibold text-emerald-400 mb-3">Recent Progress:</p>';
                    html += '<ul class="space-y-3">';
                    scores.slice(0, 5).forEach(score => {
                        const date = score.timestamp ? new Date(score.timestamp.toDate()).toLocaleDateString() : 'Saving...';
                        html += `
                            <li class="p-3 bg-gray-700 border border-gray-600 rounded-lg shadow-sm">
                                <div class="flex justify-between items-center">
                                    <span class="font-bold text-emerald-400">Week ${score.week} Score: ${score.readinessScore}/10</span>
                                    <span class="text-xs text-gray-400">${date}</span>
                                </div>
                                <p class="text-sm text-gray-300 mt-1 italic">${score.disciplineCheck}</p>
                            </li>
                        `;
                    });
                    html += '</ul>';
                    displayDiv.innerHTML = html;
                },

                // NEW: Dark mode chat bubbles
                addChatMessage: (text, sender, sources = []) => {
                    const chatMessages = document.getElementById('chatMessages');
                    
                    const containerClass = sender === 'user' ? 'justify-end' : 'justify-start';
                    const bubbleClass = sender === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-gray-700 text-gray-200 rounded-tl-none';
                    const avatar = sender === 'user' ? 'A' : 'AI';
                    const avatarClass = sender === 'user' ? 'bg-emerald-600' : 'bg-gray-600';

                    let messageHTML = `
                        <div class="flex ${containerClass}">
                            ${sender !== 'user' ? `<div class="w-8 h-8 flex-shrink-0 ${avatarClass} text-white rounded-full flex items-center justify-center text-sm font-bold mr-2">${avatar}</div>` : ''}
                            <div class="${bubbleClass} p-3 rounded-xl shadow-md max-w-[80%] break-words">
                                ${App.Logic.convertMarkdownToHtml(text)}
                                ${sources.length > 0 ? App.UI.renderSources(sources) : ''}
                            </div>
                            ${sender === 'user' ? `<div class="w-8 h-8 flex-shrink-0 ${avatarClass} text-white rounded-full flex items-center justify-center text-sm font-bold ml-2">${avatar}</div>` : ''}
                        </div>
                    `;
                    
                    chatMessages.innerHTML += messageHTML;
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                    if (typeof lucide !== 'undefined') { lucide.createIcons(); }
                },

                renderSources: (sources) => {
                    if (sources.length === 0) return '';
                    let html = '<div class="mt-2 pt-2 border-t border-emerald-700 text-xs">'; // Darker border
                    html += '<p class="font-semibold mb-1">Sources:</p>';
                    sources.forEach(source => {
                        const display = source.title ? source.title.substring(0, 50) + (source.title.length > 50 ? '...' : '') : source.uri.substring(0, 50) + '...';
                        html += `<a href="${source.uri}" target="_blank" class="block text-emerald-400 hover:text-emerald-300 truncate" title="${source.title || source.uri}">
                                <i data-lucide="external-link" class="w-3 h-3 inline-block mr-1"></i> ${display}
                            </a>`;
                    });
                    html += '</div>';
                    return html;
                }
            },

            // --- BUSINESS LOGIC & UTILITIES MODULE ---
            Logic: {
                // NEW: Coach Data Definition (Requested Feature)
                coachData: [
                    { name: "Dr. Anya Sharma", initials: "AS", title: "Head Performance Coach", performance: 95, about: "Specializes in sports psychology and optimizing athlete mental fortitude and focus during competition." },
                    { name: "Ben Carter", initials: "BC", title: "Endurance & Conditioning", performance: 88, about: "Expert in V02 max training, marathon running, and maximizing long-term cardio endurance." },
                    { name: "Mia Lopez", initials: "ML", title: "Nutrition & Recovery", performance: 92, about: "Focuses on diet plans, supplement integration, and minimizing recovery time through scientific methods." },
                    { name: "Coach X", initials: "X", title: "Tactical Analyst", performance: 75, about: "Provides advanced strategy and opposition analysis, integrating speed and GPS data into tactical plans." }
                    // Can easily extend this array to 30+ coaches if needed
                ],
                
                trainingPlanMarkdown: `
# Week 1: Foundational Strength & Mobility
## Goal
Establish baseline strength and improve joint mobility to prevent early-season injuries.
---
### Day 1: Strength & Conditioning
* **Warm-up:** 10 min dynamic stretching.
* **Session:** 3 sets of 10 reps: Squats, Deadlifts (light weight), Bench Press.
* **Focus:** Perfect form.
### Day 2: Active Recovery
* **Session:** 45 min light cycling or swimming.
* **Focus:** Maintain elevated heart rate (Zone 2).
### Day 3: Speed & Agility
* **Session:** T-drill, Box Jumps (3 sets of 5).
* **Focus:** Explosiveness and quick change of direction.
---
# Week 2: Intensity Build-Up
## Goal
Increase session intensity by 15% and introduce interval training.
---
### Day 5: Interval Training (HIIT)
* **Session:** 30/30s (30 seconds maximal effort, 30 seconds rest) for 15 minutes.
* **Focus:** Push heart rate to Zone 5 during effort phase.
`,
                
                getWeekNumber: (d) => {
                    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
                    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
                    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
                    var weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
                    return weekNo;
                },

                // NEW: Dark mode markdown converter
                convertMarkdownToHtml: (markdown) => {
                    // Headings
                    let html = markdown.replace(/^### (.*$)/gim, '</h3><h3 class="text-xl font-semibold text-emerald-300 mt-4 mb-2">$1');
                    html = html.replace(/^## (.*$)/gim, '</h2><h2 class="text-2xl font-bold text-gray-100 mt-6 mb-3">$1');
                    html = html.replace(/^# (.*$)/gim, '</h1><h1 class="text-3xl font-extrabold text-emerald-400 mt-8 mb-4">$1');

                    // Lists (unordered)
                    html = html.replace(/^\* (.*$)/gim, '<li>$1</li>');
                    html = html.replace(/<li>.*<\/li>/gim, '<ul class="list-disc list-inside ml-4 space-y-1 my-2">$&</ul>');

                    // Bold
                    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

                    // Paragraphs and dividers
                    html = html.replace(/([^\n]+)/g, '<p class="text-gray-300 leading-relaxed">$1</p>');
                    html = html.replace(/<p class="text-gray-300 leading-relaxed">---<\/p>/g, '<hr class="my-4 border-gray-700">');
                    html = html.replace(/<p class...*?><\/p>/g, ''); // Remove empty paragraphs

                    // Cleanup nested list tags
                    html = html.replace(/<\/p><ul/g, '<ul');
                    html = html.replace(/<\/ul><p/g, '</ul><p');
                    html = html.replace(/<\/p><h/g, '</p><h');
                    
                    return html;
                },

                sendMessage: async () => {
                    const chatInput = document.getElementById('chatInput');
                    const userQuery = chatInput.value.trim();

                    if (!userQuery) return;

                    App.UI.addChatMessage(userQuery, 'user');
                    chatInput.value = '';

                    const normalizedQuery = userQuery.toLowerCase().trim();
                    const foundKey = Object.keys(App.State.coachAnswers).find(key => normalizedQuery.includes(key.toLowerCase()));
                    const coachResponse = foundKey ? App.State.coachAnswers[foundKey] : App.State.coachAnswers.default;
                    
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                    App.UI.addChatMessage(coachResponse, 'coach');
                }
            }
        };
        
        // Expose App object globally so HTML can access it (though we now rely on listeners)
        window.App = App;

        // Initialize the UI
        window.onload = () => { 
            App.UI.init();
        };
        
        // This is necessary to initialize the icons that are not inside the main app
        if (typeof lucide !== 'undefined') { lucide.createIcons(); }
    </script>
</body>
</html>