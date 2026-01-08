document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Dynamic Nav Background ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '15px 0';
            nav.style.background = 'rgba(11, 15, 25, 0.95)';
        } else {
            nav.style.padding = '20px 0';
            nav.style.background = 'rgba(11, 15, 25, 0.8)';
        }
    });

    // --- Project Modal ---
    const modal = document.getElementById('projectModal');
    const modalBody = modal.querySelector('.modal-body');
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    // Project Data
    const projectData = {
        '1': {
            tag: 'Deep Learning / Computer Vision',
            title: 'Image Classification with CNN',
            image: 'image/inference.png',
            description: 'Built a Convolutional Neural Network (CNN) for multi-class image classification using the Intel Image Classification dataset from Kaggle.',
            challenge: 'The challenge was to accurately classify natural scene images into 6 distinct categories while preventing overfitting on a large dataset of 25,000+ images.',
            solution: 'Implemented a custom CNN architecture with data augmentation techniques (rotation, flipping, zoom) and deployed the model to multiple platforms including TensorFlow.js for browser-based inference.',
            metrics: [
                { value: '89%', label: 'Test Accuracy' },
                { value: '92%', label: 'Train Accuracy' },
                { value: '25k+', label: 'Images' },
                { value: '6', label: 'Categories' }
            ],
            technologies: ['TensorFlow', 'Keras', 'Python', 'CNN', 'TensorFlow.js', 'OpenCV', 'NumPy'],
            features: [
                'Custom CNN architecture with multiple convolutional layers',
                'Data augmentation pipeline to prevent overfitting',
                'Model deployment to 4 formats: .keras, .h5, SavedModel, TF.js',
                'Browser-based inference with <500ms latency',
                'Training visualization with accuracy and loss curves'
            ],
            outcome: 'Successfully achieved 89% test accuracy and deployed a production-ready model that works across server, mobile, and browser platforms.'
        },
        '2': {
            tag: 'NLP / Web Scraping',
            title: 'Sentiment Analysis: ChatGPT Reviews',
            image: 'image/piechart.png',
            description: 'Developed a web scraper to collect 10,000+ Indonesian user reviews from Google Play Store and performed sentiment analysis using Indonesian NLP techniques.',
            challenge: 'Processing Indonesian text requires specialized preprocessing. Additionally, collecting real-world data from PlayStore presented scraping challenges.',
            solution: 'Built a custom scraper using BeautifulSoup and implemented Indonesian text preprocessing with Sastrawi library for stemming and stopword removal.',
            metrics: [
                { value: '10k+', label: 'Reviews Scraped' },
                { value: '89%', label: 'Accuracy' },
                { value: '5', label: 'Top Insights' },
                { value: '100%', label: 'Indonesian' }
            ],
            technologies: ['Python', 'NLTK', 'Sastrawi', 'BeautifulSoup', 'Pandas', 'Plotly', 'TextBlob'],
            features: [
                'Custom web scraper for Google Play Store reviews',
                'Indonesian text preprocessing (tokenization, stemming, stopword removal)',
                'Sentiment classification (Positive/Negative/Neutral)',
                'Interactive WordCloud visualization',
                'Identification of top 5 user pain points and satisfaction drivers'
            ],
            outcome: 'Generated actionable insights for product improvement, identifying key user concerns and popular features through data-driven analysis.'
        },
        '3': {
            tag: 'Machine Learning',
            title: 'Customer Segmentation',
            image: 'image/image.png',
            description: 'Comparative analysis and implementation of multiple machine learning algorithms for both classification and clustering tasks, demonstrating end-to-end ML pipeline development.',
            challenge: 'Selecting the optimal algorithm for a given dataset requires understanding the trade-offs between different approaches and systematic evaluation.',
            solution: 'Implemented and compared 4 classification algorithms (KNN, Random Forest, Neural Network, Decision Tree) using systematic hyperparameter tuning and performed clustering analysis for customer segmentation.',
            metrics: [
                { value: '99%', label: 'Decision Tree Accuracy' },
                { value: '4', label: 'Algorithms' },
                { value: '3', label: 'Clusters' },
                { value: '100%', label: 'Automated' }
            ],
            technologies: ['Python', 'Scikit-learn', 'Keras', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib'],
            features: [
                'Comprehensive algorithm comparison (KNN, RF, NN, Decision Tree)',
                'Hyperparameter tuning using GridSearchCV',
                'Model evaluation with multiple metrics (precision, recall, F1, AUC)',
                'K-Means clustering for customer segmentation',
                'Production-ready model serialization (.h5 format)'
            ],
            outcome: 'Developed a complete ML pipeline with systematic model selection, achieving optimal performance through data-driven algorithm comparison and delivering production-ready models.'
        }
    };

    // Render Modal Content Function (must be defined before use)
    function renderModal(project) {
        const metricsHTML = project.metrics.map(m => `
            <div class="bg-white/5 p-5 rounded-xl border border-white/10 text-center">
                <span class="text-3xl font-extrabold text-accent block">${m.value}</span>
                <span class="text-sm text-gray-400 mt-1 block">${m.label}</span>
            </div>
        `).join('');

        const techHTML = project.technologies.map(t => `
            <span class="bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold">${t}</span>
        `).join('');

        const featuresHTML = project.features.map(f => `
            <li class="py-2 pl-6 relative text-gray-400 leading-relaxed">
                <span class="absolute left-0 text-accent font-bold">▹</span>
                ${f}
            </li>
        `).join('');

        modalBody.innerHTML = `
            <div class="mb-5">
                <span class="text-accent text-xs font-bold uppercase tracking-wide mb-5 block">${project.tag}</span>
                <h2 class="text-3xl font-extrabold mb-3">${project.title}</h2>
            </div>
            ${project.image ? `<img src="${project.image}" alt="${project.title}" class="w-full h-72 object-contain rounded-2xl my-5 bg-gradient-to-br from-slate-800 to-slate-900">` : ''}
            
            <div class="my-8">
                <h3 class="text-xl mb-4 text-accent font-bold">📌 Overview</h3>
                <p class="text-gray-400 leading-relaxed">${project.description}</p>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-5 my-8">
                ${metricsHTML}
            </div>

            <div class="my-8">
                <h3 class="text-xl mb-4 text-accent font-bold">🎯 Challenge</h3>
                <p class="text-gray-400 leading-relaxed">${project.challenge}</p>
            </div>

            <div class="my-8">
                <h3 class="text-xl mb-4 text-accent font-bold">💡 Solution</h3>
                <p class="text-gray-400 leading-relaxed">${project.solution}</p>
            </div>

            <div class="my-8">
                <h3 class="text-xl mb-4 text-accent font-bold">✨ Key Features</h3>
                <ul class="list-none p-0">
                    ${featuresHTML}
                </ul>
            </div>

            <div class="my-8">
                <h3 class="text-xl mb-4 text-accent font-bold">🚀 Technologies</h3>
                <div class="flex flex-wrap gap-3 mt-4">
                    ${techHTML}
                </div>
            </div>

            <div class="my-8">
                <h3 class="text-xl mb-4 text-accent font-bold">🏆 Outcome</h3>
                <p class="text-gray-400 leading-relaxed">${project.outcome}</p>
            </div>
        `;
    }

    // Open Modal - with console debugging
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            console.log('🔵 Card clicked!'); // Debug

            const projectId = card.getAttribute('data-project');
            console.log('🔵 Project ID:', projectId); // Debug

            const project = projectData[projectId];

            if (project) {
                console.log('🟢 Project found:', project.title); // Debug

                renderModal(project);

                // Remove hidden class
                modal.classList.remove('hidden');

                // Add flex display classes for centering
                modal.classList.add('flex', 'items-center', 'justify-center');

                console.log('🟢 Modal should be visible now'); // Debug
                console.log('🟢 Modal classes:', modal.className); // Debug

                document.body.style.overflow = 'hidden';
            } else {
                console.error('🔴 Project NOT found for ID:', projectId);
            }
        });
    });

    // Close Modal
    const closeModal = () => {
        console.log('🔵 Closing modal'); // Debug
        modal.classList.add('hidden');
        modal.classList.remove('flex', 'items-center', 'justify-center');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Debug: log when script loads
    console.log('✅ Script loaded successfully');
    console.log('✅ Project cards found:', document.querySelectorAll('.project-card').length);
    console.log('✅ Modal element:', modal ? 'Found' : 'NOT FOUND');

});
