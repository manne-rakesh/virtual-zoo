class VirtualZoo {
    constructor() {
        this.currentSection = 'habitat';
        this.currentQuiz = 0;
        this.quizScore = 0;
        this.quizAnswers = [];
        this.currentCamera = 'lion';
        
        this.quizQuestions = [
            {
                question: "What is the scientific name of the African Lion?",
                options: [
                    "Panthera leo",
                    "Panthera tigris",
                    "Felis leo",
                    "Leo africanus"
                ],
                correct: 0,
                explanation: "Panthera leo is the scientific name for the African Lion, belonging to the genus Panthera."
            },
            {
                question: "How fast can an African Elephant run?",
                options: [
                    "Up to 25 km/h",
                    "Up to 40 km/h",
                    "Up to 60 km/h",
                    "Up to 80 km/h"
                ],
                correct: 1,
                explanation: "African Elephants can reach speeds of up to 40 km/h when charging or in danger."
            },
            {
                question: "What period did the Brachiosaurus live in?",
                options: [
                    "Triassic Period",
                    "Cretaceous Period",
                    "Late Jurassic Period",
                    "Early Jurassic Period"
                ],
                correct: 2,
                explanation: "Brachiosaurus lived during the Late Jurassic Period, approximately 150-145 million years ago."
            },
            {
                question: "What is the average lifespan of an African Lion in the wild?",
                options: [
                    "5-8 years",
                    "10-14 years",
                    "15-20 years",
                    "20-25 years"
                ],
                correct: 1,
                explanation: "African Lions typically live 10-14 years in the wild, though they can live longer in captivity."
            },
            {
                question: "What type of diet did Brachiosaurus have?",
                options: [
                    "Carnivore",
                    "Omnivore",
                    "Herbivore",
                    "Insectivore"
                ],
                correct: 2,
                explanation: "Brachiosaurus was a herbivore, feeding on high vegetation like conifers and ferns."
            }
        ];

        this.animalData = {
            lion: {
                name: "African Lion",
                scientific: "Panthera leo",
                icon: "🦁",
                description: "The African Lion is known as the 'King of the Jungle' and is one of Africa's most iconic predators. Lions are social cats that live in groups called prides.",
                facts: [
                    "Lions are the only cats that live in groups",
                    "A lion's roar can be heard from 5 miles away",
                    "Female lions do most of the hunting",
                    "Lions sleep 16-20 hours per day",
                    "Male lions grow manes to appear more intimidating"
                ],
                habitat: "African savannas, grasslands, and open woodlands",
                conservation: "Vulnerable - Population declining due to habitat loss and human conflict"
            },
            elephant: {
                name: "African Elephant",
                scientific: "Loxodonta africana",
                icon: "🐘",
                description: "African Elephants are the largest land mammals on Earth. They are highly intelligent animals with complex social structures and remarkable memory.",
                facts: [
                    "Elephants can weigh up to 7,000 kilograms",
                    "They have excellent memories and can recognize hundreds of individuals",
                    "Elephants use their trunks for breathing, smelling, touching, and grasping",
                    "They can live up to 70 years in the wild",
                    "Elephants are afraid of bees and will avoid them"
                ],
                habitat: "African savannas, forests, and grasslands",
                conservation: "Endangered - Threatened by poaching for ivory and habitat loss"
            },
            dinosaur: {
                name: "Brachiosaurus",
                scientific: "Brachiosaurus altithorax",
                icon: "🦕",
                description: "Brachiosaurus was one of the largest dinosaurs that ever lived. This gentle giant was a long-necked sauropod that lived during the Late Jurassic period.",
                facts: [
                    "Could reach heights of up to 12 meters",
                    "Had a unique body structure with front legs longer than back legs",
                    "Weighed as much as 12 African Elephants",
                    "Fed on high vegetation that other dinosaurs couldn't reach",
                    "Had nostrils on top of its head, not at the end of its snout"
                ],
                habitat: "Late Jurassic forests and floodplains (150-145 million years ago)",
                conservation: "Extinct - Lived approximately 150-145 million years ago"
            }
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.startAnimations();
        this.showSection('habitat');
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.showSection(e.target.dataset.section);
            });
        });

        // Animal info buttons
        document.querySelectorAll('.info-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.showAnimalModal(e.target.dataset.animal);
            });
        });

        // Modal close
        document.querySelector('.close-btn').addEventListener('click', () => {
            this.closeModal();
        });

        // Camera selector
        document.querySelectorAll('.camera-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchCamera(e.target.dataset.animal);
            });
        });

        // Quiz retry
        document.getElementById('retry-quiz').addEventListener('click', () => {
            this.resetQuiz();
        });

        // Click outside modal to close
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal();
            }
        });
    }

    showSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Update sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        this.currentSection = sectionName;

        // Initialize section-specific features
        if (sectionName === 'quiz') {
            this.initQuiz();
        }
    }

    showAnimalModal(animal) {
        const data = this.animalData[animal];
        const modalBody = document.getElementById('modal-body');
        
        modalBody.innerHTML = `
            <div class="animal-header" style="text-align: center; margin-bottom: 30px;">
                <div style="font-size: 4rem; margin-bottom: 15px;">${data.icon}</div>
                <h2 style="color: #2D5016; margin-bottom: 5px;">${data.name}</h2>
                <p style="font-style: italic; color: #666; font-size: 1.1rem;">${data.scientific}</p>
            </div>
            
            <div style="margin-bottom: 25px;">
                <h3 style="color: #2D5016; margin-bottom: 10px;">Description</h3>
                <p style="line-height: 1.8; color: #333;">${data.description}</p>
            </div>
            
            <div style="margin-bottom: 25px;">
                <h3 style="color: #2D5016; margin-bottom: 15px;">Fascinating Facts</h3>
                <ul style="list-style: none; padding: 0;">
                    ${data.facts.map(fact => `
                        <li style="background: rgba(45, 80, 22, 0.05); padding: 10px; margin: 8px 0; border-radius: 8px; border-left: 4px solid #FFD700;">
                            ${fact}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div style="margin-bottom: 25px;">
                <h3 style="color: #2D5016; margin-bottom: 10px;">Habitat</h3>
                <p style="line-height: 1.8; color: #333; background: rgba(45, 80, 22, 0.05); padding: 15px; border-radius: 10px;">
                    🏠 ${data.habitat}
                </p>
            </div>
            
            <div>
                <h3 style="color: #2D5016; margin-bottom: 10px;">Conservation Status</h3>
                <p style="line-height: 1.8; color: #333; background: rgba(220, 53, 69, 0.1); padding: 15px; border-radius: 10px; border-left: 4px solid #dc3545;">
                    ⚠️ ${data.conservation}
                </p>
            </div>
        `;
        
        document.getElementById('animal-modal').style.display = 'block';
    }

    closeModal() {
        document.getElementById('animal-modal').style.display = 'none';
    }

    switchCamera(animal) {
        // Update active camera button
        document.querySelectorAll('.camera-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-animal="${animal}"]`).classList.add('active');

        // Update all camera views
        const animalIcon = this.animalData[animal].icon;
        document.getElementById('front-animal').textContent = animalIcon;
        document.getElementById('side-animal').textContent = animalIcon;
        document.getElementById('back-animal').textContent = animalIcon;
        document.getElementById('top-animal').textContent = animalIcon;

        this.currentCamera = animal;
    }

    initQuiz() {
        if (document.getElementById('quiz-content').children.length === 0) {
            this.resetQuiz();
        }
    }

    resetQuiz() {
        this.currentQuiz = 0;
        this.quizScore = 0;
        this.quizAnswers = [];
        
        document.getElementById('quiz-results').style.display = 'none';
        document.getElementById('quiz-content').style.display = 'block';
        
        this.showQuestion();
    }

    showQuestion() {
        const question = this.quizQuestions[this.currentQuiz];
        const content = document.getElementById('quiz-content');
        
        // Update progress
        const progress = ((this.currentQuiz + 1) / this.quizQuestions.length) * 100;
        document.getElementById('progress').style.width = progress + '%';
        document.getElementById('current-q').textContent = this.currentQuiz + 1;
        document.getElementById('total-q').textContent = this.quizQuestions.length;
        
        content.innerHTML = `
            <div class="quiz-question">
                <div class="question-text">
                    ${question.question}
                </div>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <div class="option" data-index="${index}">
                            ${option}
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="quiz-navigation">
                <button class="quiz-btn" id="prev-btn" ${this.currentQuiz === 0 ? 'disabled' : ''}>
                    Previous
                </button>
                <button class="quiz-btn" id="next-btn" disabled>
                    ${this.currentQuiz === this.quizQuestions.length - 1 ? 'Finish Quiz' : 'Next'}
                </button>
            </div>
        `;

        // Bind option selection
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', (e) => {
                this.selectOption(e.target);
            });
        });

        // Bind navigation
        document.getElementById('prev-btn').addEventListener('click', () => {
            this.previousQuestion();
        });
        
        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextQuestion();
        });

        // Restore previous answer if exists
        if (this.quizAnswers[this.currentQuiz] !== undefined) {
            const selectedIndex = this.quizAnswers[this.currentQuiz];
            document.querySelector(`[data-index="${selectedIndex}"]`).classList.add('selected');
            document.getElementById('next-btn').disabled = false;
        }
    }

    selectOption(optionElement) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Add selection
        optionElement.classList.add('selected');
        
        // Store answer
        const selectedIndex = parseInt(optionElement.dataset.index);
        this.quizAnswers[this.currentQuiz] = selectedIndex;
        
        // Enable next button
        document.getElementById('next-btn').disabled = false;
    }

    previousQuestion() {
        if (this.currentQuiz > 0) {
            this.currentQuiz--;
            this.showQuestion();
        }
    }

    nextQuestion() {
        if (this.currentQuiz < this.quizQuestions.length - 1) {
            this.currentQuiz++;
            this.showQuestion();
        } else {
            this.finishQuiz();
        }
    }

    finishQuiz() {
        // Calculate score
        this.quizScore = 0;
        for (let i = 0; i < this.quizQuestions.length; i++) {
            if (this.quizAnswers[i] === this.quizQuestions[i].correct) {
                this.quizScore++;
            }
        }

        // Show results
        document.getElementById('quiz-content').style.display = 'none';
        document.getElementById('quiz-results').style.display = 'block';
        
        document.getElementById('final-score').textContent = this.quizScore;
        
        let message = '';
        const percentage = (this.quizScore / this.quizQuestions.length) * 100;
        
        if (percentage >= 80) {
            message = "Excellent! You're a wildlife expert! 🦁";
        } else if (percentage >= 60) {
            message = "Great job! You know your animals well! 🐘";
        } else if (percentage >= 40) {
            message = "Good effort! Keep learning about wildlife! 🦕";
        } else {
            message = "Keep exploring and learning! Every expert started somewhere! 📚";
        }
        
        document.getElementById('score-message').textContent = message;

        // Update progress to 100%
        document.getElementById('progress').style.width = '100%';
    }

    startAnimations() {
        // Animate animal cards on hover
        document.querySelectorAll('.animal-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.animal-icon');
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            });
            
            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.animal-icon');
                icon.style.transform = 'scale(1) rotate(0deg)';
            });
        });

        // Random tree swaying
        setInterval(() => {
            document.querySelectorAll('.tree').forEach(tree => {
                const randomDelay = Math.random() * 2;
                tree.style.animationDelay = randomDelay + 's';
            });
        }, 5000);

        // Camera view animations
        setInterval(() => {
            document.querySelectorAll('.animal-3d').forEach(animal => {
                animal.style.transform += ' scale(1.1)';
                setTimeout(() => {
                    animal.style.transform = animal.style.transform.replace(' scale(1.1)', '');
                }, 500);
            });
        }, 3000);
    }
}

// Initialize the Virtual Zoo when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VirtualZoo();
});

// Add some interactive sound effects simulation
class SoundEffects {
    constructor() {
        this.bindSoundEffects();
    }

    bindSoundEffects() {
        // Simulate animal sounds on click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('animal-icon')) {
                this.playAnimalSound(e.target);
            }
        });
    }

    playAnimalSound(element) {
        // Visual feedback for sound
        element.style.transform = 'scale(1.5)';
        element.style.filter = 'drop-shadow(0 0 10px #FFD700)';
        
        // Create sound notification
        const soundNotification = document.createElement('div');
        soundNotification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #FFD700, #FFA500);
            color: #2D5016;
            padding: 10px 20px;
            border-radius: 20px;
            font-weight: bold;
            z-index: 1000;
            animation: fadeInOut 2s ease-in-out;
        `;
        soundNotification.textContent = '🔊 Animal Sound!';
        document.body.appendChild(soundNotification);

        // Reset animation
        setTimeout(() => {
            element.style.transform = '';
            element.style.filter = '';
            document.body.removeChild(soundNotification);
        }, 2000);
    }
}

// Add CSS for sound notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(100px); }
        20%, 80% { opacity: 1; transform: translateX(0); }
        100% { opacity: 0; transform: translateX(100px); }
    }
`;
document.head.appendChild(style);

// Initialize sound effects
document.addEventListener('DOMContentLoaded', () => {
    new SoundEffects();
});