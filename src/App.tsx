import React, { useState, useEffect, useRef } from 'react';
import AnimalViewer3D from './AnimalViewer3D';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Camera,
  Info,
  Award,
  MapPin,
  Clock,
  Heart,
  Zap,
  Eye,
  Star,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Share2,
  Download
} from 'lucide-react';
import ChatBot from './ChatBot';

interface Animal {
  id: string;
  name: string;
  scientificName: string;
  emoji: string;
  habitat: string;
  status: string;
  weight: string;
  speed: string;
  lifespan: string;
  diet: string;
  facts: string[];
  description: string;
  color: string;
  sound: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const animals: Animal[] = [
  {
    id: 'lion',
    name: 'African Lion',
    scientificName: 'Panthera leo',
    emoji: '🦁',
    habitat: 'African Savannas',
    status: 'Vulnerable',
    weight: '120-250 kg',
    speed: '80 km/h',
    lifespan: '10-14 years',
    diet: 'Carnivore',
    color: 'from-amber-400 to-orange-600',
    sound: 'ROAAAAR!',
    description: 'Known as the King of the Jungle, lions are apex predators with incredible social structures. They live in prides and are the only cats that hunt cooperatively.',
    facts: [
      'A lion\'s roar can be heard from 8 kilometers away',
      'Lions sleep 16-20 hours per day to conserve energy',
      'Female lions do 85-90% of the hunting for the pride',
      'Male lions can weigh up to 250kg and grow magnificent manes',
      'Lions have night vision 6 times better than humans'
    ]
  },
  {
    id: 'elephant',
    name: 'African Elephant',
    scientificName: 'Loxodonta africana',
    emoji: '🐘',
    habitat: 'African Forests & Grasslands',
    status: 'Endangered',
    weight: '4,000-7,000 kg',
    speed: '40 km/h',
    lifespan: '60-70 years',
    diet: 'Herbivore',
    color: 'from-gray-400 to-gray-700',
    sound: 'TRUMPET!',
    description: 'The largest land mammals on Earth, elephants are incredibly intelligent with complex emotions and social bonds that last a lifetime.',
    facts: [
      'Elephants can remember other elephants for decades',
      'They use infrasonic calls to communicate over long distances',
      'An elephant\'s trunk has over 40,000 muscles',
      'They can live up to 70 years and mourn their dead',
      'Elephants are afraid of bees and will flee from them'
    ]
  },
  {
    id: 'trex',
    name: 'Tyrannosaurus Rex',
    scientificName: 'Tyrannosaurus rex',
    emoji: '🦖',
    habitat: 'Cretaceous Forests',
    status: 'Extinct (68 MYA)',
    weight: '8,000-15,000 kg',
    speed: '25 km/h',
    lifespan: '28-30 years',
    diet: 'Carnivore',
    color: 'from-green-500 to-emerald-700',
    sound: 'RAAAWR!',
    description: 'One of the most fearsome predators ever to walk the Earth, T-Rex was the apex predator of the late Cretaceous period with bone-crushing jaws.',
    facts: [
      'T-Rex had teeth up to 20cm long - the size of bananas',
      'Their bite force was 12,800 pounds per square inch',
      'They had excellent vision and could see up to 6km away',
      'T-Rex arms were small but incredibly strong - could lift 180kg each',
      'They lived 68-66 million years ago in North America'
    ]
  },
  {
    id: 'giraffe',
    name: 'Giraffe',
    scientificName: 'Giraffa camelopardalis',
    emoji: '🦒',
    habitat: 'African Savannas & Woodlands',
    status: 'Vulnerable',
    weight: '800-1,200 kg',
    speed: '60 km/h',
    lifespan: '20-25 years',
    diet: 'Herbivore',
    color: 'from-yellow-400 to-amber-600',
    sound: 'HUMMM!',
    description: 'The tallest land animal on Earth, giraffes use their incredible height to browse leaves that other animals cannot reach. Their unique spotted pattern is like a fingerprint - no two are alike.',
    facts: [
      'Giraffes can grow up to 5.5 meters tall - as high as a two-story building',
      'Their tongues are 45cm long and blue-black in color to prevent sunburn',
      'Despite their long necks, giraffes have the same number of neck bones as humans - just 7',
      'They only need to drink water once every few days',
      'Giraffes sleep standing up and only for 4-5 hours per day'
    ]
  },
  {
    id: 'zebra',
    name: 'Plains Zebra',
    scientificName: 'Equus quagga',
    emoji: '🦓',
    habitat: 'African Grasslands',
    status: 'Near Threatened',
    weight: '220-320 kg',
    speed: '65 km/h',
    lifespan: '20-25 years',
    diet: 'Herbivore',
    color: 'from-slate-300 to-slate-700',
    sound: 'BRAY-BARK!',
    description: 'Famous for their distinctive black and white stripes, zebras are highly social animals that live in family groups. Their stripe patterns are unique to each individual.',
    facts: [
      'No two zebras have exactly the same stripe pattern',
      'Zebra stripes may help confuse predators and regulate body temperature',
      'They can run at speeds up to 65 km/h to escape predators',
      'Zebras are very social and communicate through facial expressions and sounds',
      'A group of zebras is called a "dazzle" or "zeal"'
    ]
  },
  {
    id: 'penguin',
    name: 'Emperor Penguin',
    scientificName: 'Aptenodytes forsteri',
    emoji: '🐧',
    habitat: 'Antarctic Ice Sheets',
    status: 'Near Threatened',
    weight: '22-45 kg',
    speed: '9 km/h (land), 35 km/h (water)',
    lifespan: '15-20 years',
    diet: 'Carnivore',
    color: 'from-blue-400 to-slate-800',
    sound: 'SQUAWK!',
    description: 'The largest of all penguin species, Emperor Penguins are remarkable for their ability to survive in the harshest conditions on Earth. They can dive deeper than any other bird.',
    facts: [
      'Emperor Penguins can dive up to 500 meters deep and hold their breath for 22 minutes',
      'Males incubate eggs on their feet for 64 days without eating',
      'They huddle together in groups of thousands to survive -40°C temperatures',
      'Penguins can swim at speeds up to 35 km/h underwater',
      'They have excellent underwater vision and can see in dim light'
    ]
  },
  {
    id: 'panda',
    name: 'Giant Panda',
    scientificName: 'Ailuropoda melanoleuca',
    emoji: '🐼',
    habitat: 'Chinese Mountain Forests',
    status: 'Vulnerable',
    weight: '70-120 kg',
    speed: '32 km/h',
    lifespan: '15-20 years',
    diet: 'Herbivore',
    color: 'from-slate-100 to-slate-900',
    sound: 'BLEAT-CHIRP!',
    description: 'Giant Pandas are beloved worldwide for their distinctive black and white coloring. Despite being classified as carnivores, they eat almost exclusively bamboo.',
    facts: [
      'Pandas eat 12-38 kg of bamboo every single day',
      'They have a "pseudo-thumb" - an enlarged wrist bone that helps them grip bamboo',
      'Newborn pandas are pink, blind, and about the size of a stick of butter',
      'Pandas spend 12-16 hours a day eating bamboo',
      'Their black and white coloring may help them camouflage in snowy, rocky habitats'
    ]
  },
  {
    id: 'tiger',
    name: 'Bengal Tiger',
    scientificName: 'Panthera tigris tigris',
    emoji: '🐯',
    habitat: 'Indian Forests & Grasslands',
    status: 'Endangered',
    weight: '180-260 kg',
    speed: '65 km/h',
    lifespan: '10-15 years',
    diet: 'Carnivore',
    color: 'from-orange-500 to-red-700',
    sound: 'ROAR-GROWL!',
    description: 'The largest cat species in the world, Bengal Tigers are powerful solitary hunters with distinctive orange and black stripes. They are excellent swimmers and often cool off in water.',
    facts: [
      'Each tiger\'s stripe pattern is unique, like human fingerprints',
      'Tigers can leap up to 10 meters in a single bound',
      'They have night vision 6 times better than humans',
      'A tiger\'s roar can be heard from 3 kilometers away',
      'Unlike most cats, tigers are excellent swimmers and enjoy water'
    ]
  },
  {
    id: 'gorilla',
    name: 'Mountain Gorilla',
    scientificName: 'Gorilla beringei beringei',
    emoji: '🦍',
    habitat: 'Central African Mountains',
    status: 'Endangered',
    weight: '140-200 kg',
    speed: '40 km/h',
    lifespan: '35-40 years',
    diet: 'Herbivore',
    color: 'from-gray-700 to-slate-900',
    sound: 'GRUNT-ROAR!',
    description: 'Mountain Gorillas are gentle giants and our closest living relatives after chimpanzees. They live in family groups led by a dominant silverback male.',
    facts: [
      'Gorillas share 98.3% of their DNA with humans',
      'They are incredibly strong - estimated to be 10 times stronger than an adult human',
      'Gorillas communicate using over 25 different vocalizations',
      'Each gorilla has unique fingerprints and nose prints',
      'They build new nests to sleep in every single night'
    ]
  }
];

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "How far can a lion's roar be heard?",
    options: ["2 kilometers", "5 kilometers", "8 kilometers", "12 kilometers"],
    correct: 2,
    explanation: "A lion's roar can be heard from up to 8 kilometers away, helping them communicate across vast territories.",
    difficulty: 'easy'
  },
  {
    id: 2,
    question: "What is the bite force of a Tyrannosaurus Rex?",
    options: ["5,000 PSI", "8,500 PSI", "12,800 PSI", "15,000 PSI"],
    correct: 2,
    explanation: "T-Rex had a bite force of 12,800 pounds per square inch - enough to crush a car!",
    difficulty: 'hard'
  },
  {
    id: 3,
    question: "How many muscles does an elephant's trunk have?",
    options: ["15,000", "25,000", "40,000", "60,000"],
    correct: 2,
    explanation: "An elephant's trunk contains over 40,000 muscles, making it incredibly versatile and strong.",
    difficulty: 'medium'
  },
  {
    id: 4,
    question: "What percentage of hunting do female lions do?",
    options: ["60-70%", "75-80%", "85-90%", "95-100%"],
    correct: 2,
    explanation: "Female lions do 85-90% of the hunting for their pride, working together in coordinated attacks.",
    difficulty: 'medium'
  },
  {
    id: 5,
    question: "How long can elephants remember other elephants?",
    options: ["5 years", "10 years", "20 years", "Decades"],
    correct: 3,
    explanation: "Elephants have incredible memories and can remember other elephants for decades, even recognizing them after long separations.",
    difficulty: 'easy'
  },
  {
    id: 6,
    question: "How tall can a giraffe grow?",
    options: ["3.5 meters", "4.5 meters", "5.5 meters", "6.5 meters"],
    correct: 2,
    explanation: "Giraffes can grow up to 5.5 meters tall - as high as a two-story building!",
    difficulty: 'medium'
  },
  {
    id: 7,
    question: "What is unique about each zebra's stripes?",
    options: ["They change with age", "No two patterns are the same", "They glow at night", "They indicate gender"],
    correct: 1,
    explanation: "No two zebras have exactly the same stripe pattern - they're like fingerprints!",
    difficulty: 'easy'
  },
  {
    id: 8,
    question: "How deep can Emperor Penguins dive?",
    options: ["100 meters", "250 meters", "500 meters", "750 meters"],
    correct: 2,
    explanation: "Emperor Penguins can dive up to 500 meters deep and hold their breath for 22 minutes!",
    difficulty: 'hard'
  },
  {
    id: 9,
    question: "How much bamboo does a Giant Panda eat per day?",
    options: ["5-10 kg", "12-38 kg", "40-50 kg", "60-70 kg"],
    correct: 1,
    explanation: "Pandas eat 12-38 kg of bamboo every single day, spending 12-16 hours eating!",
    difficulty: 'medium'
  },
  {
    id: 10,
    question: "How much stronger are gorillas compared to adult humans?",
    options: ["3 times", "5 times", "10 times", "15 times"],
    correct: 2,
    explanation: "Gorillas are estimated to be 10 times stronger than an adult human despite their gentle nature.",
    difficulty: 'medium'
  },
  {
    id: 11,
    question: "How many neck bones do giraffes have?",
    options: ["7 (same as humans)", "12", "15", "20"],
    correct: 0,
    explanation: "Despite their long necks, giraffes have the same number of neck bones as humans - just 7!",
    difficulty: 'hard'
  },
  {
    id: 12,
    question: "What percentage of DNA do gorillas share with humans?",
    options: ["85.5%", "92.3%", "98.3%", "99.9%"],
    correct: 2,
    explanation: "Gorillas share 98.3% of their DNA with humans, making them one of our closest living relatives.",
    difficulty: 'hard'
  },
  {
    id: 13,
    question: "How fast can a Bengal Tiger run?",
    options: ["40 km/h", "50 km/h", "65 km/h", "80 km/h"],
    correct: 2,
    explanation: "Bengal Tigers can run at speeds up to 65 km/h when chasing prey.",
    difficulty: 'easy'
  },
  {
    id: 14,
    question: "What is a group of zebras called?",
    options: ["A herd", "A pack", "A dazzle", "A pride"],
    correct: 2,
    explanation: "A group of zebras is called a 'dazzle' or 'zeal' - fitting for their striking appearance!",
    difficulty: 'easy'
  },
  {
    id: 15,
    question: "How long do male Emperor Penguins incubate eggs without eating?",
    options: ["30 days", "45 days", "64 days", "90 days"],
    correct: 2,
    explanation: "Male Emperor Penguins incubate eggs on their feet for 64 days without eating in extreme Antarctic conditions.",
    difficulty: 'hard'
  }
];

function App() {
  const [activeSection, setActiveSection] = useState('habitat');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [cameraAngle, setCameraAngle] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [visitedAnimals, setVisitedAnimals] = useState<Set<string>>(new Set());
  const [achievements, setAchievements] = useState<string[]>([]);
  const [variantIndex, setVariantIndex] = useState(0);
  const viewerRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    const container = viewerRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      container.requestFullscreen?.().catch(() => { });
    } else {
      document.exitFullscreen?.().catch(() => { });
    }
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  const playAnimalSound = (animal: Animal) => {
    if (!soundEnabled) return;

    // Show visual feedback
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full shadow-lg z-50 animate-slide-in flex items-center gap-2';
    notification.innerHTML = `<span class="text-2xl">${animal.emoji}</span><span class="font-semibold">${animal.sound}</span>`;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add('opacity-0', 'transition-opacity', 'duration-500');
      setTimeout(() => notification.remove(), 500);
    }, 2000);

    // Actual animal sound URLs from free sources
    const soundUrls: Record<string, string[]> = {
      lion: [
        'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8e1c298.mp3', // Lion roar
        '/sounds/lion.mp3'
      ],
      elephant: [
        'https://cdn.pixabay.com/audio/2022/03/10/audio_b88a64f9c3.mp3', // Elephant trumpet
        '/sounds/elephant.mp3'
      ],
      trex: [
        'https://cdn.pixabay.com/audio/2022/03/24/audio_1e0f0d3f5a.mp3', // Dinosaur roar
        '/sounds/trex.mp3',
        '/sounds/dinosaur.mp3'
      ],
      giraffe: [
        'https://cdn.pixabay.com/audio/2023/10/30/audio_c3b3f3c298.mp3', // Animal grunt
        '/sounds/giraffe.mp3'
      ],
      zebra: [
        'https://cdn.pixabay.com/audio/2022/05/13/audio_d1c8e1f298.mp3', // Horse/zebra sound
        '/sounds/zebra.mp3'
      ],
      penguin: [
        'https://cdn.pixabay.com/audio/2022/03/15/audio_e8f8a1c298.mp3', // Bird squawk
        '/sounds/penguin.mp3'
      ],
      panda: [
        'https://cdn.pixabay.com/audio/2022/11/22/audio_f3c8e1c298.mp3', // Bear sound
        '/sounds/panda.mp3'
      ],
      tiger: [
        'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8e1c298.mp3', // Tiger roar (similar to lion)
        '/sounds/tiger.mp3'
      ],
      gorilla: [
        'https://cdn.pixabay.com/audio/2023/07/18/audio_a8b8c1d298.mp3', // Gorilla grunt
        '/sounds/gorilla.mp3'
      ]
    };

    const urls = soundUrls[animal.id] || [];

    // Try to play from the sound URLs
    const tryPlaySound = async (urlList: string[]) => {
      for (const url of urlList) {
        try {
          const audio = new Audio(url);
          audio.volume = 0.7;
          await audio.play();
          return true; // Successfully played
        } catch (error) {
          console.warn(`Failed to play sound from ${url}:`, error);
          continue; // Try next URL
        }
      }
      return false; // All URLs failed
    };

    // Try to play the sound, fallback to synthesized if all fail
    tryPlaySound(urls).then(success => {
      if (!success) {
        // Fallback to synthesized sound
        console.log('Using synthesized sound fallback for', animal.id);
        try {
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);

          // Different frequencies for different animals
          const frequencies: Record<string, number> = {
            lion: 200,
            elephant: 100,
            trex: 150,
            giraffe: 180,
            zebra: 220,
            penguin: 400,
            panda: 300,
            tiger: 190,
            gorilla: 160
          };

          const frequency = frequencies[animal.id] || 200;
          const duration = 0.6;

          oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + duration);
        } catch (error) {
          console.error('Audio playback failed:', error);
        }
      }
    });
  };

  const handleAnimalClick = (animal: Animal) => {
    setSelectedAnimal(animal);
    playAnimalSound(animal);
    setVisitedAnimals(prev => new Set([...prev, animal.id]));

    // Add achievement for visiting all animals (9 total)
    if (visitedAnimals.size === 8 && !visitedAnimals.has(animal.id)) {
      setAchievements(prev => [...prev, '🌟 Explorer: Visited all 9 animals!']);
    }
  };

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    const newAnswers = [...quizAnswers];
    newAnswers[currentQuiz] = answerIndex;
    setQuizAnswers(newAnswers);

    if (answerIndex === quizQuestions[currentQuiz].correct) {
      setQuizScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuiz < quizQuestions.length - 1) {
      setCurrentQuiz(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setShowQuizResults(true);
      // Add achievement for completing quiz with 80% or higher
      if (quizScore >= 12) {
        setAchievements(prev => [...prev, '🏆 Quiz Master: Scored 80% or higher!']);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(0);
    setQuizScore(0);
    setQuizAnswers([]);
    setShowQuizResults(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const rotateCameraAngle = () => {
    setCameraAngle(prev => (prev + 90) % 360);
  };

  const renderHabitat = () => (
    <div className="relative min-h-screen bg-gradient-to-b from-sky-400 via-green-400 to-green-600 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Clouds */}
        <div className="absolute top-10 left-10 text-6xl animate-float">☁️</div>
        <div className="absolute top-20 right-20 text-4xl animate-float-delayed">☁️</div>
        <div className="absolute top-32 left-1/3 text-5xl animate-float-slow">☁️</div>

        {/* Trees */}
        <div className="absolute bottom-20 left-10 text-8xl animate-sway">🌳</div>
        <div className="absolute bottom-16 left-32 text-6xl animate-sway-delayed">🌲</div>
        <div className="absolute bottom-24 right-20 text-7xl animate-sway-slow">🌳</div>
        <div className="absolute bottom-12 right-40 text-5xl animate-sway">🌲</div>

        {/* Grass and Flowers */}
        <div className="absolute bottom-8 left-1/4 text-4xl animate-pulse">🌾</div>
        <div className="absolute bottom-6 right-1/3 text-3xl animate-pulse-delayed">🌸</div>
        <div className="absolute bottom-10 left-2/3 text-3xl animate-pulse">🌺</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl max-w-4xl w-full">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-green-800 mb-4 animate-bounce-gentle">
              🌍 Virtual Ecosystem
            </h1>
            <p className="text-xl text-green-700 mb-6">
              Welcome to our living, breathing digital habitat
            </p>

            {/* Ecosystem Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl">
                <div className="text-2xl font-bold">25°C</div>
                <div className="text-sm opacity-90">Temperature</div>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl">
                <div className="text-2xl font-bold">65%</div>
                <div className="text-sm opacity-90">Humidity</div>
              </div>
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-4 rounded-xl">
                <div className="text-2xl font-bold">9</div>
                <div className="text-sm opacity-90">Species</div>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl">
                <div className="text-2xl font-bold">{visitedAnimals.size}/9</div>
                <div className="text-sm opacity-90">Discovered</div>
              </div>
            </div>

            {/* Interactive Elements */}
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${soundEnabled
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-gray-300 text-gray-600 hover:bg-gray-400'
                  }`}
              >
                {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                {soundEnabled ? 'Sound On' : 'Sound Off'}
              </button>

              <button
                onClick={() => setActiveSection('animals')}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
              >
                <Eye size={20} />
                Explore Animals
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnimals = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 animate-glow">
            🦁 Animal Kingdom
          </h1>
          <p className="text-xl text-purple-200">
            Discover the magnificent creatures of our virtual zoo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {animals.map((animal, index) => (
            <div
              key={animal.id}
              className={`group relative bg-gradient-to-br ${animal.color} p-8 rounded-3xl shadow-2xl cursor-pointer transform transition-all duration-500 hover:scale-105 hover:rotate-1 animate-slide-up`}
              style={{ animationDelay: `${index * 200}ms` }}
              onClick={() => handleAnimalClick(animal)}
            >
              {/* Animal Emoji with Animation */}
              <div className="text-center mb-6">
                <div className="text-8xl mb-4 animate-bounce-gentle group-hover:animate-spin-slow">
                  {animal.emoji}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{animal.name}</h3>
                <p className="text-white/80 italic">{animal.scientificName}</p>
              </div>

              {/* Quick Stats */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-white/90">
                  <MapPin size={16} />
                  <span className="text-sm">{animal.habitat}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Clock size={16} />
                  <span className="text-sm">{animal.lifespan}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Zap size={16} />
                  <span className="text-sm">Max Speed: {animal.speed}</span>
                </div>
              </div>

              {/* Status Badge */}
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${animal.status.includes('Endangered') ? 'bg-red-500 text-white' :
                animal.status.includes('Vulnerable') ? 'bg-yellow-500 text-black' :
                  'bg-gray-500 text-white'
                }`}>
                {animal.status}
              </div>

              {/* Visited Badge */}
              {visitedAnimals.has(animal.id) && (
                <div className="absolute top-4 left-4 bg-green-500 text-white p-2 rounded-full animate-pulse">
                  <Star size={16} />
                </div>
              )}

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-white/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="mt-12 bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Award className="text-yellow-400" />
              Achievements Unlocked!
            </h3>
            <div className="space-y-2">
              {achievements.map((achievement, index) => (
                <div key={index} className="bg-yellow-400/20 text-yellow-200 px-4 py-2 rounded-lg animate-slide-in">
                  🏆 {achievement}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Animal Detail Modal */}
      {selectedAnimal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className={`bg-gradient-to-r ${selectedAnimal.color} p-8 text-white rounded-t-3xl`}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-6xl mb-4 animate-bounce-gentle">{selectedAnimal.emoji}</div>
                  <h2 className="text-4xl font-bold mb-2">{selectedAnimal.name}</h2>
                  <p className="text-xl opacity-90 italic">{selectedAnimal.scientificName}</p>
                </div>
                <button
                  onClick={() => setSelectedAnimal(null)}
                  className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-8">
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                {selectedAnimal.description}
              </p>

              {/* Detailed Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-blue-600">{selectedAnimal.weight}</div>
                  <div className="text-sm text-blue-500">Weight</div>
                </div>
                <div className="bg-green-50 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-green-600">{selectedAnimal.speed}</div>
                  <div className="text-sm text-green-500">Max Speed</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-purple-600">{selectedAnimal.lifespan}</div>
                  <div className="text-sm text-purple-500">Lifespan</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-orange-600">{selectedAnimal.diet}</div>
                  <div className="text-sm text-orange-500">Diet</div>
                </div>
              </div>

              {/* Fun Facts */}
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Amazing Facts</h3>
              <div className="space-y-3 mb-8">
                {selectedAnimal.facts.map((fact, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border-l-4 border-blue-400 animate-slide-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <p className="text-gray-700">💡 {fact}</p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => playAnimalSound(selectedAnimal)}
                  className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${selectedAnimal.color} text-white rounded-full font-semibold hover:scale-105 transition-transform`}
                >
                  <Volume2 size={20} />
                  Play Sound: {selectedAnimal.sound}
                </button>
                <button
                  onClick={() => setActiveSection('cameras')}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-full font-semibold hover:scale-105 transition-transform"
                >
                  <Camera size={20} />
                  View in 3D
                </button>
                <button
                  onClick={() => setActiveSection('chat')}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-semibold hover:scale-105 transition-transform"
                >
                  <Info size={20} />
                  Ask AI Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderQuiz = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-8">
      <div className="max-w-4xl mx-auto">
        {!showQuizResults ? (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
            {/* Quiz Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">🧠 Wildlife Quiz Challenge</h1>
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="bg-white/20 px-4 py-2 rounded-full text-white">
                  Question {currentQuiz + 1} of {quizQuestions.length}
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-full text-white">
                  Score: {quizScore}/{quizQuestions.length}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-white/20 rounded-full h-3 mb-6">
                <div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${((currentQuiz + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="mb-8">
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${quizQuestions[currentQuiz].difficulty === 'easy' ? 'bg-green-500 text-white' :
                quizQuestions[currentQuiz].difficulty === 'medium' ? 'bg-yellow-500 text-black' :
                  'bg-red-500 text-white'
                }`}>
                {quizQuestions[currentQuiz].difficulty.toUpperCase()}
              </div>
              <h2 className="text-2xl font-bold text-white mb-6">
                {quizQuestions[currentQuiz].question}
              </h2>

              {/* Options */}
              <div className="space-y-4 mb-6">
                {quizQuestions[currentQuiz].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuizAnswer(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full p-4 rounded-xl text-left font-semibold transition-all duration-300 transform hover:scale-102 ${selectedAnswer === null
                      ? 'bg-white/20 text-white hover:bg-white/30'
                      : selectedAnswer === index
                        ? index === quizQuestions[currentQuiz].correct
                          ? 'bg-green-500 text-white'
                          : 'bg-red-500 text-white'
                        : index === quizQuestions[currentQuiz].correct
                          ? 'bg-green-500 text-white'
                          : 'bg-white/10 text-white/60'
                      }`}
                  >
                    <span className="font-bold mr-3">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </button>
                ))}
              </div>

              {/* Explanation */}
              {showExplanation && (
                <div className="bg-blue-500/20 border border-blue-400 rounded-xl p-4 mb-6 animate-slide-in">
                  <h4 className="font-bold text-blue-200 mb-2">Explanation:</h4>
                  <p className="text-blue-100">{quizQuestions[currentQuiz].explanation}</p>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between">
                <button
                  onClick={() => {
                    if (currentQuiz > 0) {
                      setCurrentQuiz(prev => prev - 1);
                      setSelectedAnswer(quizAnswers[currentQuiz - 1] || null);
                      setShowExplanation(quizAnswers[currentQuiz - 1] !== undefined);
                    }
                  }}
                  disabled={currentQuiz === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-white/20 text-white rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/30 transition-colors"
                >
                  <ChevronLeft size={20} />
                  Previous
                </button>

                {selectedAnswer !== null && (
                  <button
                    onClick={nextQuestion}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-semibold hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105"
                  >
                    {currentQuiz === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next'}
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Quiz Results */
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl text-center">
            <div className="text-6xl mb-6 animate-bounce-gentle">
              {quizScore >= 4 ? '🏆' : quizScore >= 3 ? '🥈' : '🥉'}
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Quiz Complete!</h2>
            <div className="text-6xl font-bold text-white mb-4">
              {quizScore}/{quizQuestions.length}
            </div>
            <p className="text-xl text-white/80 mb-8">
              {quizScore >= 4 ? 'Outstanding! You\'re a wildlife expert! 🦁' :
                quizScore >= 3 ? 'Great job! You know your animals well! 🐘' :
                  'Good effort! Keep learning about wildlife! 🦖'}
            </p>

            {/* Score Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-green-500/20 p-4 rounded-xl">
                <div className="text-2xl font-bold text-green-400">{quizScore}</div>
                <div className="text-green-300">Correct</div>
              </div>
              <div className="bg-red-500/20 p-4 rounded-xl">
                <div className="text-2xl font-bold text-red-400">{quizQuestions.length - quizScore}</div>
                <div className="text-red-300">Incorrect</div>
              </div>
              <div className="bg-blue-500/20 p-4 rounded-xl">
                <div className="text-2xl font-bold text-blue-400">{Math.round((quizScore / quizQuestions.length) * 100)}%</div>
                <div className="text-blue-300">Score</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={resetQuiz}
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
              >
                <RotateCcw size={20} />
                Try Again
              </button>
              <button
                onClick={() => setActiveSection('animals')}
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-semibold hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105"
              >
                <Eye size={20} />
                Explore Animals
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderCameras = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-2">🦁 3D Viewer</h1>
          <p className="text-blue-200">Rotate, zoom, and switch between available models</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {animals.map((animal) => (
            <button
              key={animal.id}
              onClick={() => { setSelectedAnimal(animal); setVariantIndex(0); }}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-semibold transition-all ${selectedAnimal?.id === animal.id ? 'bg-white text-black' : 'bg-white/20 text-white hover:bg-white/30'}`}
            >
              <span className="text-xl">{animal.emoji}</span>
              {animal.name}
            </button>
          ))}
        </div>
        {selectedAnimal ? (
          <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/40 rounded-2xl p-3 md:p-4 shadow-2xl backdrop-blur">
            <div ref={viewerRef} className={`relative overflow-hidden ${isFullscreen ? 'h-[100svh] rounded-none bg-black' : 'h-[72vh] md:h-[78vh] rounded-xl bg-black/40'}`}>
              <AnimalViewer3D
                key={`${selectedAnimal.id}-${variantIndex}-${isFullscreen ? 'fs' : 'win'}`}
                animalId={selectedAnimal.id as any}
                className="w-full h-full"
                azimuthDeg={cameraAngle}
                polarDeg={35}
                variantIndex={variantIndex}
                autoRotate
                autoRotateSpeed={0.6}
              />
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2">
                <button onClick={() => setVariantIndex((v) => Math.max(0, v - 1))} className="px-4 py-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition">Prev Model</button>
                <button onClick={() => setVariantIndex((v) => v + 1)} className="px-4 py-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition">Next Model</button>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={rotateCameraAngle} className="px-3 py-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition flex items-center gap-2"><RotateCcw size={16} />Rotate</button>
                <button onClick={() => selectedAnimal && playAnimalSound(selectedAnimal)} className="px-3 py-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition flex items-center gap-2"><Volume2 size={16} />Sound</button>
                <button onClick={toggleFullscreen} className="px-3 py-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition">
                  {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-white/70">Select an animal above to open the 3D viewer</div>
        )}
      </div>
    </div>
  );

  const renderNavigation = () => (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl">🦁</div>
            <span className="text-xl font-bold text-white">Virtual Zoo</span>
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: 'habitat', label: 'Habitat', icon: '🌍' },
              { id: 'animals', label: 'Animals', icon: '🦁' },
              { id: 'quiz', label: 'Quiz', icon: '🧠' },
              { id: 'cameras', label: 'Cameras', icon: '📹' },
              { id: 'chat', label: 'Chat', icon: '💬' }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 ${activeSection === section.id
                  ? 'bg-white text-black'
                  : 'text-white hover:bg-white/20'
                  }`}
              >
                <span>{section.icon}</span>
                <span className="hidden md:inline">{section.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen">
      {renderNavigation()}
      <div className="pt-16">
        {activeSection === 'habitat' && renderHabitat()}
        {activeSection === 'animals' && renderAnimals()}
        {activeSection === 'quiz' && renderQuiz()}
        {activeSection === 'cameras' && renderCameras()}
        {activeSection === 'chat' && (
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
            <div className="max-w-6xl mx-auto">
              <ChatBot contextAnimal={selectedAnimal || undefined as any} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;