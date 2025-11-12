// AI Portal - Main JavaScript File
// Handles all interactive functionality

class AIPortal {
    constructor() {
        this.tools = [];
        this.filteredTools = [];
        this.selectedTools = [];
        this.currentView = 'home'; // 'home' or 'category'
        this.currentCategory = '';
        this.searchQuery = '';
        this.categories = [
            {
                id: 'text',
                name: 'Text Generation',
                icon: '✍️',
                description: 'AI tools for writing, content creation, and text processing',
                gradient: 'from-blue-500 to-cyan-500',
                count: 0
            },
            {
                id: 'image',
                name: 'Image Generation',
                icon: '🎨',
                description: 'Create stunning visuals and artwork with AI',
                gradient: 'from-purple-500 to-pink-500',
                count: 0
            },
            {
                id: 'video',
                name: 'Video Generation',
                icon: '🎬',
                description: 'Generate and edit videos using artificial intelligence',
                gradient: 'from-red-500 to-orange-500',
                count: 0
            },
            {
                id: 'audio',
                name: 'Audio Generation',
                icon: '🎵',
                description: 'Create music, voices, and audio content with AI',
                gradient: 'from-green-500 to-teal-500',
                count: 0
            },
            {
                id: 'coding',
                name: 'Coding & Design',
                icon: '💻',
                description: 'AI-powered development and design tools',
                gradient: 'from-indigo-500 to-purple-500',
                count: 0
            },
            {
                id: 'productivity',
                name: 'Productivity',
                icon: '⚡',
                description: 'Boost efficiency with AI automation tools',
                gradient: 'from-yellow-500 to-red-500',
                count: 0
            }
        ];
        
        this.init();
    }

    init() {
        this.loadAllTools();
        this.setupEventListeners();
        this.setupTheme();
        this.showHomeView();
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase();
                this.handleSearch();
            });
        }

        // Back button
        const backButton = document.getElementById('backButton');
        if (backButton) {
            backButton.addEventListener('click', () => this.showHomeView());
        }

        // Close modal on backdrop click
        const modal = document.getElementById('comparisonModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeComparison();
                }
            });
        }

        // Close modal button
        const closeModalBtn = document.getElementById('closeModal');
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => this.closeComparison());
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.currentView === 'category') {
                    this.showHomeView();
                } else {
                    this.closeComparison();
                }
            }
        });
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            document.documentElement.classList.add('dark');
            this.updateThemeIcon(true);
        }
    }

    toggleTheme() {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        this.updateThemeIcon(isDark);
    }

    updateThemeIcon(isDark) {
        const sunIcon = document.getElementById('sunIcon');
        const moonIcon = document.getElementById('moonIcon');
        
        if (isDark) {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        } else {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        }
    }

    toggleSearch() {
        const searchSection = document.getElementById('searchSection');
        const searchInput = document.getElementById('searchInput');
        
        searchSection.classList.toggle('hidden');
        if (!searchSection.classList.contains('hidden')) {
            searchInput.focus();
        }
    }

    showHomeView() {
        this.currentView = 'home';
        const homeView = document.getElementById('homeView');
        const categoryView = document.getElementById('categoryView');
        const backButton = document.getElementById('backButton');
        
        if (homeView) homeView.classList.remove('hidden');
        if (categoryView) categoryView.classList.add('hidden');
        if (backButton) backButton.classList.add('hidden');
        
        this.updateCategoryCounts();
        this.renderCategories();
    }

    showCategoryView(categoryId) {
        this.currentView = 'category';
        this.currentCategory = categoryId;
        
        const homeView = document.getElementById('homeView');
        const categoryView = document.getElementById('categoryView');
        const backButton = document.getElementById('backButton');
        
        if (homeView) homeView.classList.add('hidden');
        if (categoryView) categoryView.classList.remove('hidden');
        if (backButton) backButton.classList.remove('hidden');
        
        this.renderCategoryView();
    }

    updateCategoryCounts() {
        this.categories.forEach(category => {
            category.count = this.tools.filter(tool => 
                tool.category.toLowerCase().includes(category.id) ||
                (category.id === 'text' && tool.category === 'Text Generation') ||
                (category.id === 'image' && tool.category === 'Image Generation') ||
                (category.id === 'video' && tool.category === 'Video Generation') ||
                (category.id === 'audio' && tool.category === 'Audio Generation') ||
                (category.id === 'coding' && tool.category === 'Coding & Design') ||
                (category.id === 'productivity' && tool.category === 'Productivity')
            ).length;
        });
    }

    renderCategories() {
        const categoriesGrid = document.getElementById('categoriesGrid');
        if (!categoriesGrid) return;

        categoriesGrid.innerHTML = this.categories.map(category => `
            <div class="category-card h-full bg-gradient-to-br ${category.gradient} p-8 rounded-3xl text-white cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl group relative overflow-hidden" 
                 onclick="aiPortal.showCategoryView('${category.id}')">
                <div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div class="relative z-10 h-full flex flex-col justify-between">
                    <div>
                        <div class="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">${category.icon}</div>
                        <h3 class="text-2xl font-black mb-3">${category.name}</h3>
                        <p class="text-lg opacity-90 mb-6 font-medium">${category.description}</p>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
                            <span class="text-2xl font-black">${category.count}</span>
                            <span class="text-sm font-medium ml-1">tools</span>
                        </div>
                        <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                            <svg class="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderCategoryView() {
        const category = this.categories.find(cat => cat.id === this.currentCategory);
        if (!category) return;

        // Update category header
        const categoryTitle = document.getElementById('categoryTitle');
        const categoryDescription = document.getElementById('categoryDescription');
        
        if (categoryTitle) categoryTitle.textContent = category.name;
        if (categoryDescription) categoryDescription.textContent = category.description;

        // Filter and render tools
        const categoryTools = this.tools.filter(tool => 
            tool.category.toLowerCase().includes(category.id) ||
            (category.id === 'text' && tool.category === 'Text Generation') ||
            (category.id === 'image' && tool.category === 'Image Generation') ||
            (category.id === 'video' && tool.category === 'Video Generation') ||
            (category.id === 'audio' && tool.category === 'Audio Generation') ||
            (category.id === 'coding' && tool.category === 'Coding & Design') ||
            (category.id === 'productivity' && tool.category === 'Productivity')
        );

        this.renderTools(categoryTools);
    }

    loadAllTools() {
        // This will be populated with data from ai-tools.js
        if (typeof aiToolsData !== 'undefined') {
            this.tools = aiToolsData;
            this.filteredTools = aiToolsData;
        } else {
            // Fallback data if ai-tools.js is not loaded
            this.tools = [];
            this.filteredTools = [];
        }
    }

    handleSearch() {
        if (!this.searchQuery.trim()) {
            if (this.currentView === 'home') {
                return;
            } else {
                this.renderCategoryView();
                return;
            }
        }

        // Filter tools based on search
        this.filteredTools = this.tools.filter(tool => {
            return tool.name.toLowerCase().includes(this.searchQuery) ||
                   tool.description.toLowerCase().includes(this.searchQuery) ||
                   tool.category.toLowerCase().includes(this.searchQuery) ||
                   (tool.features && tool.features.some(feature => feature.toLowerCase().includes(this.searchQuery)));
        });

        if (this.currentView === 'home') {
            // If searching from home, show category view with search results
            this.currentView = 'category';
            const homeView = document.getElementById('homeView');
            const categoryView = document.getElementById('categoryView');
            const backButton = document.getElementById('backButton');
            
            if (homeView) homeView.classList.add('hidden');
            if (categoryView) categoryView.classList.remove('hidden');
            if (backButton) backButton.classList.remove('hidden');
            
            const categoryTitle = document.getElementById('categoryTitle');
            const categoryDescription = document.getElementById('categoryDescription');
            
            if (categoryTitle) categoryTitle.textContent = 'Search Results';
            if (categoryDescription) categoryDescription.textContent = `Found ${this.filteredTools.length} tools matching "${this.searchQuery}"`;
        }

        this.renderTools();
    }

    filterAndRenderTools() {
        this.filteredTools = this.tools.filter(tool => {
            const matchesSearch = !this.searchQuery || 
                tool.name.toLowerCase().includes(this.searchQuery) ||
                tool.description.toLowerCase().includes(this.searchQuery) ||
                tool.category.toLowerCase().includes(this.searchQuery) ||
                (tool.features && tool.features.some(feature => feature.toLowerCase().includes(this.searchQuery)));
            
            const matchesCategory = !this.currentCategory || 
                tool.category.toLowerCase().includes(this.currentCategory.toLowerCase());
            
            return matchesSearch && matchesCategory;
        });
        
        this.renderTools();
    }

    resetFilters() {
        this.currentCategory = '';
        this.currentPricing = '';
        this.searchQuery = '';
        
        document.getElementById('categoryFilter').value = '';
        document.getElementById('pricingFilter').value = '';
        document.getElementById('searchInput').value = '';
        
        this.filterTools();
    }

    renderTools(toolsToRender = null) {
        const toolsGrid = document.getElementById('toolsGrid');
        if (!toolsGrid) return;

        const tools = toolsToRender || this.filteredTools;
        
        if (tools.length === 0) {
            toolsGrid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <div class="text-6xl mb-4">🔍</div>
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">No tools found</h3>
                    <p class="text-gray-600 dark:text-gray-400">Try adjusting your search or filters</p>
                </div>
            `;
            return;
        }
        
        toolsGrid.innerHTML = tools.map(tool => this.createToolCard(tool)).join('');
        
        // Add stagger animation
        const cards = toolsGrid.querySelectorAll('.tool-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('animate-scale-in');
        });

        // Add event listeners for compare buttons
         document.querySelectorAll('.compare-btn').forEach(btn => {
             btn.addEventListener('click', (e) => {
                 const tool = JSON.parse(e.target.dataset.tool);
                 this.addToComparison(tool);
             });
         });
     }

     toggleToolSelection(toolName) {
         const tool = this.tools.find(t => t.name === toolName);
         if (!tool) return;

         const index = this.selectedTools.findIndex(t => t.name === toolName);
         if (index > -1) {
             this.selectedTools.splice(index, 1);
         } else {
             if (this.selectedTools.length < 3) {
                 this.selectedTools.push(tool);
             } else {
                 alert('You can only compare up to 3 tools at once.');
                 // Uncheck the checkbox
                 const checkbox = document.querySelector(`[data-tool-id="${toolName}"]`);
                 if (checkbox) checkbox.checked = false;
                 return;
             }
         }

         this.updateCompareButton();
     }

     updateCompareButton() {
         const compareBtn = document.getElementById('compareButton');
         if (compareBtn) {
             if (this.selectedTools.length > 0) {
                 compareBtn.textContent = `Compare (${this.selectedTools.length})`;
                 compareBtn.classList.remove('hidden');
             } else {
                 compareBtn.classList.add('hidden');
             }
         }
     }

     showToolDetails(toolName) {
         const tool = this.tools.find(t => t.name === toolName);
         if (!tool) return;

         // Create a simple modal for tool details
         const modal = document.createElement('div');
         modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4';
         modal.innerHTML = `
             <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
                 <div class="flex items-center justify-between mb-4">
                     <h3 class="text-xl font-bold text-gray-900 dark:text-white">${tool.name}</h3>
                     <button onclick="this.parentElement.parentElement.parentElement.remove()" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                         <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                         </svg>
                     </button>
                 </div>
                 <div class="space-y-4">
                     <p class="text-gray-700 dark:text-gray-300">${tool.description}</p>
                     <div class="flex items-center justify-between">
                         <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Category:</span>
                         <span class="text-sm text-gray-900 dark:text-white">${tool.category}</span>
                     </div>
                     <div class="flex items-center justify-between">
                         <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Pricing:</span>
                         <span class="text-sm text-gray-900 dark:text-white">${tool.pricing}</span>
                     </div>
                     <div class="flex items-center justify-between">
                         <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Rating:</span>
                         <span class="text-sm text-gray-900 dark:text-white">${tool.rating || '4.5'}/5</span>
                     </div>
                     ${tool.features ? `
                         <div>
                             <span class="text-sm font-medium text-gray-600 dark:text-gray-400 block mb-2">Features:</span>
                             <div class="flex flex-wrap gap-2">
                                 ${tool.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                             </div>
                         </div>
                     ` : ''}
                     <a href="${tool.url}" target="_blank" class="block w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-center py-3 px-4 rounded-xl transition-all duration-300 font-bold">
                         Visit ${tool.name}
                     </a>
                 </div>
             </div>
         `;
         
         document.body.appendChild(modal);
         
         // Close on backdrop click
         modal.addEventListener('click', (e) => {
             if (e.target === modal) {
                 modal.remove();
             }
         });
     }

     showComparison() {
         if (this.selectedTools.length < 2) {
             alert('Please select at least 2 tools to compare.');
             return;
         }

         const modal = document.getElementById('comparisonModal');
         const tbody = document.getElementById('comparisonTableBody');
         
         if (!modal || !tbody) return;

         // Clear existing content
         tbody.innerHTML = '';

         // Create comparison rows
         const features = ['Name', 'Category', 'Pricing', 'Rating', 'Description'];
         
         features.forEach(feature => {
             const row = document.createElement('tr');
             row.innerHTML = `
                 <td class="px-4 py-3 font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700">${feature}</td>
                 ${this.selectedTools.map(tool => {
                     let value = '';
                     switch(feature) {
                         case 'Name': value = tool.name; break;
                         case 'Category': value = tool.category; break;
                         case 'Pricing': value = tool.pricing; break;
                         case 'Rating': value = `${tool.rating || '4.5'}/5`; break;
                         case 'Description': value = tool.description; break;
                     }
                     return `<td class="px-4 py-3 text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">${value}</td>`;
                 }).join('')}
             `;
             tbody.appendChild(row);
         });

         modal.classList.remove('hidden');
     }

     closeComparison() {
         const modal = document.getElementById('comparisonModal');
         if (modal) {
             modal.classList.add('hidden');
         }
     }

     addToComparison(tool) {
         if (this.selectedTools.length >= 3) {
             alert('You can only compare up to 3 tools at once.');
             return;
         }
         
         if (!this.selectedTools.find(t => t.name === tool.name)) {
             this.selectedTools.push(tool);
             this.updateCompareButton();
         }
     }

    createToolCard(tool) {
        const pricingClass = {
            'Free': 'pricing-free',
            'Freemium': 'pricing-freemium', 
            'Paid': 'pricing-paid'
        };

        const stars = Array.from({length: 5}, (_, i) => 
            i < Math.floor(tool.rating || 4.5) ? '★' : '☆'
        ).join('');

        return `
            <div class="tool-card bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20 dark:border-gray-700/20 group overflow-hidden">
                <div class="p-6">
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex items-center space-x-3">
                            <div class="w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                                ${tool.icon || tool.name.charAt(0)}
                            </div>
                            <div>
                                <h3 class="font-black text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">${tool.name}</h3>
                                <p class="text-sm text-gray-600 dark:text-gray-400 font-medium">${tool.category}</p>
                            </div>
                        </div>
                        <input type="checkbox" class="custom-checkbox" data-tool-id="${tool.name}" 
                               onchange="aiPortal.toggleToolSelection('${tool.name}')">
                    </div>
                    
                    <p class="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2 font-medium leading-relaxed">${tool.description}</p>
                    
                    <div class="flex items-center justify-between mb-4">
                        <span class="pricing-badge ${pricingClass[tool.pricing] || 'pricing-free'}">
                            ${tool.pricing}
                        </span>
                        <div class="rating-stars">
                            <span class="text-yellow-400 text-lg">${stars}</span>
                            <span class="text-sm text-gray-600 dark:text-gray-400 ml-2 font-medium">${tool.rating || '4.5'}</span>
                        </div>
                    </div>
                    
                    <div class="flex flex-wrap gap-2 mb-6">
                        ${(tool.features || []).slice(0, 2).map(feature => 
                            `<span class="feature-tag">${feature}</span>`
                        ).join('')}
                    </div>
                    
                    <div class="flex space-x-3">
                        <a href="${tool.url}" target="_blank" 
                           class="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-center py-3 px-4 rounded-xl transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl transform hover:scale-105">
                            Launch Tool
                        </a>
                        <button onclick="aiPortal.showToolDetails('${tool.name}')" 
                                class="p-3 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-xl hover:bg-white/70 dark:hover:bg-gray-700/70 transition-all duration-300 group">
                            <svg class="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderToolListItem(tool) {
        return `
            <div class="tool-list-item bg-white dark:bg-gray-700 rounded-lg p-4 shadow hover:shadow-lg transition-all duration-300">
                <div class="flex items-center space-x-4">
                    <div class="text-3xl">${tool.icon || '🔧'}</div>
                    <div class="flex-1">
                        <div class="flex items-center justify-between">
                            <h3 class="text-lg font-bold text-gray-900 dark:text-white">${tool.name}</h3>
                            <div class="flex items-center space-x-4">
                                <span class="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
                                    ${tool.category}
                                </span>
                                <span class="text-xs font-medium text-gray-500 dark:text-gray-400">${tool.pricing}</span>
                                <div class="flex items-center space-x-1">
                                    <span class="text-yellow-400">⭐</span>
                                    <span class="text-sm font-medium text-gray-600 dark:text-gray-400">${tool.rating || '4.5'}</span>
                                </div>
                            </div>
                        </div>
                        <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">${tool.description}</p>
                        <div class="flex space-x-2 mt-3">
                            <button class="bg-blue-600 text-white py-1 px-3 rounded text-sm font-medium hover:bg-blue-700 transition-colors" 
                                    onclick="window.open('${tool.url}', '_blank')">
                                Kunjungi
                            </button>
                            <button class="compare-btn bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-1 px-3 rounded text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                                    data-tool='${JSON.stringify(tool)}'>
                                Bandingkan
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    setView(view) {
        this.currentView = view;
        
        const gridBtn = document.getElementById('gridView');
        const listBtn = document.getElementById('listView');
        
        if (view === 'grid') {
            gridBtn.className = 'p-2 bg-blue-600 text-white rounded-lg';
            listBtn.className = 'p-2 bg-gray-300 text-gray-700 rounded-lg';
        } else {
            gridBtn.className = 'p-2 bg-gray-300 text-gray-700 rounded-lg';
            listBtn.className = 'p-2 bg-blue-600 text-white rounded-lg';
        }
        
        this.renderTools();
    }

    updateToolsCount() {
        const count = this.filteredTools.length;
        document.getElementById('toolsCount').textContent = count;
    }

    addToComparison(tool) {
        if (this.selectedTools.length >= 3) {
            alert('Maksimal 3 tools untuk perbandingan');
            return;
        }
        
        if (!this.selectedTools.find(t => t.name === tool.name)) {
            this.selectedTools.push(tool);
            this.showComparisonNotification();
        }
    }

    showComparisonNotification() {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
        notification.textContent = `${this.selectedTools.length} tools dipilih untuk perbandingan`;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    openComparison() {
        if (this.selectedTools.length === 0) {
            alert('Pilih minimal 1 tool untuk perbandingan');
            return;
        }
        
        this.renderComparison();
        document.getElementById('comparisonModal').classList.remove('hidden');
    }

    closeComparison() {
        document.getElementById('comparisonModal').classList.add('hidden');
    }

    renderComparison() {
        const content = document.getElementById('comparisonContent');
        
        if (this.selectedTools.length === 0) {
            content.innerHTML = `
                <div class="text-center py-8">
                    <div class="text-4xl mb-4">📊</div>
                    <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Belum ada tools dipilih</h3>
                    <p class="text-gray-600 dark:text-gray-400">Klik tombol "Bandingkan" pada tools yang ingin dibandingkan</p>
                </div>
            `;
            return;
        }
        
        content.innerHTML = `
            <div class="overflow-x-auto">
                <table class="w-full border-collapse">
                    <thead>
                        <tr class="border-b border-gray-200 dark:border-gray-600">
                            <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Fitur</th>
                            ${this.selectedTools.map(tool => `
                                <th class="text-center py-3 px-4 font-semibold text-gray-900 dark:text-white">
                                    <div class="flex flex-col items-center">
                                        <div class="text-2xl mb-1">${tool.icon || '🔧'}</div>
                                        <div>${tool.name}</div>
                                        <button class="text-red-500 text-xs mt-1 hover:text-red-700" onclick="aiPortal.removeFromComparison('${tool.name}')">
                                            Hapus
                                        </button>
                                    </div>
                                </th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-gray-100 dark:border-gray-700">
                            <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">Kategori</td>
                            ${this.selectedTools.map(tool => `
                                <td class="py-3 px-4 text-center text-gray-600 dark:text-gray-400">${tool.category}</td>
                            `).join('')}
                        </tr>
                        <tr class="border-b border-gray-100 dark:border-gray-700">
                            <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">Harga</td>
                            ${this.selectedTools.map(tool => `
                                <td class="py-3 px-4 text-center text-gray-600 dark:text-gray-400">${tool.pricing}</td>
                            `).join('')}
                        </tr>
                        <tr class="border-b border-gray-100 dark:border-gray-700">
                            <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">Rating</td>
                            ${this.selectedTools.map(tool => `
                                <td class="py-3 px-4 text-center text-gray-600 dark:text-gray-400">
                                    <div class="flex items-center justify-center space-x-1">
                                        <span class="text-yellow-400">⭐</span>
                                        <span>${tool.rating || '4.5'}</span>
                                    </div>
                                </td>
                            `).join('')}
                        </tr>
                        <tr>
                            <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">Aksi</td>
                            ${this.selectedTools.map(tool => `
                                <td class="py-3 px-4 text-center">
                                    <button class="bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors" 
                                            onclick="window.open('${tool.url}', '_blank')">
                                        Kunjungi
                                    </button>
                                </td>
                            `).join('')}
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="mt-6 text-center">
                <button onclick="aiPortal.clearComparison()" class="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors">
                    Hapus Semua
                </button>
            </div>
        `;
    }

    removeFromComparison(toolName) {
        this.selectedTools = this.selectedTools.filter(tool => tool.name !== toolName);
        this.renderComparison();
    }

    clearComparison() {
        this.selectedTools = [];
        this.renderComparison();
    }

    setupAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                }
            });
        }, observerOptions);

        // Observe all tool cards and category cards
        setTimeout(() => {
            document.querySelectorAll('.tool-card, .category-card').forEach(card => {
                observer.observe(card);
            });
        }, 100);
    }

     resetFilters() {
         this.searchQuery = '';
         this.currentCategory = '';
         this.selectedTools = [];
         
         const searchInput = document.getElementById('searchInput');
         if (searchInput) searchInput.value = '';
         
         // Reset checkboxes
         document.querySelectorAll('.custom-checkbox').forEach(checkbox => {
             checkbox.checked = false;
         });
         
         this.updateCompareButton();
         
         if (this.currentView === 'category') {
             this.renderCategoryView();
         } else {
             this.showHomeView();
         }
     }

     setView(view) {
         this.currentView = view;
         // This method can be extended for different view types if needed
     }

     loadMoreTools() {
         // This method can be implemented if pagination is needed
         console.log('Load more tools functionality can be added here');
     }

     updateToolsCount() {
         const toolsCount = document.getElementById('toolsCount');
         if (toolsCount) {
             toolsCount.textContent = this.filteredTools.length;
         }
     }

     setupAnimations() {
         // Add any additional animations setup here
         const observer = new IntersectionObserver((entries) => {
             entries.forEach(entry => {
                 if (entry.isIntersecting) {
                     entry.target.classList.add('animate-fade-in');
                 }
             });
         });

         // Observe elements that should animate on scroll
         document.querySelectorAll('.tool-card, .category-card').forEach(el => {
             observer.observe(el);
         });
     }

     toggleSearch() {
         const searchContainer = document.getElementById('searchContainer');
         if (searchContainer) {
             searchContainer.classList.toggle('hidden');
             const searchInput = document.getElementById('searchInput');
             if (searchInput && !searchContainer.classList.contains('hidden')) {
                 searchInput.focus();
             }
         }
     }

     openComparison() {
         this.showComparison();
     }
 }
 
 // Initialize the portal when DOM is loaded
 document.addEventListener('DOMContentLoaded', () => {
     window.aiPortal = new AIPortal();
 });

// Smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to open search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        aiPortal.toggleSearch();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        aiPortal.closeComparison();
        document.getElementById('searchSection').classList.add('hidden');
    }
});