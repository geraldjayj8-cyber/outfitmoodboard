// App Router - handles application routing
const AppRouter = Backbone.Router.extend({
    routes: {
        'home': 'showHome',
        'add': 'showAdd',
        'favorites': 'showFavorites',
        'about': 'showAbout',
        'outfit/:id': 'showOutfitDetail',
        '*path': 'showHome' // Default route
    },

    initialize: function(options) {
        this.outfits = options.outfits;
        this.user = options.user;
        
        // Initialize views
        this.outfitListView = new OutfitListView({ collection: this.outfits });
        this.addOutfitView = new AddOutfitView({ collection: this.outfits });
        this.favoritesView = new FavoritesView({ collection: this.outfits });
        this.outfitDetailView = new OutfitDetailView();
        
        // Set up event listeners
        this.setupEventListeners();
        this.setupTheme();
    },

    setupEventListeners: function() {
        // Navigation clicks
        $('.nav-link').on('click', this.handleNavClick.bind(this));
        
        // Search and filter
        $('#searchInput').on('input', this.handleSearch.bind(this));
        $('#categoryFilter').on('change', this.handleFilter.bind(this));
        
        // Outfit detail events
        Backbone.on('showOutfitDetail', this.showOutfitDetailModal.bind(this));
    },

    setupTheme: function() {
        // Set initial theme
        const theme = this.user.get('theme') || 'light';
        document.body.setAttribute('data-theme', theme);
        $('#themeToggle').text(theme === 'light' ? '🌙' : '☀️');
        
        // Theme toggle
        $('#themeToggle').on('click', this.toggleTheme.bind(this));
    },

    toggleTheme: function() {
        this.user.toggleTheme();
        const newTheme = this.user.get('theme');
        document.body.setAttribute('data-theme', newTheme);
        $('#themeToggle').text(newTheme === 'light' ? '🌙' : '☀️');
    },

    handleNavClick: function(e) {
        e.preventDefault();
        const route = $(e.target).attr('href').substring(1);
        this.navigate(route, { trigger: true });
    },

    handleSearch: function() {
        const query = $('#searchInput').val();
        const filteredOutfits = this.outfits.searchByName(query);
        this.updateOutfitList(filteredOutfits, query);
    },

    handleFilter: function() {
        const category = $('#categoryFilter').val();
        const filteredOutfits = this.outfits.filterByCategory(category);
        this.updateOutfitList(filteredOutfits, false, category);
    },

    updateOutfitList: function(outfits, query, category) {
        $('#outfit-list').empty();
        
        if (outfits.length === 0) {
            let message = 'No outfits found';
            if (query) message = 'No outfits matching your search';
            if (category) message = `No outfits in the ${category} category`;
            
            $('#outfit-list').html(`
                <div class="empty-state">
                    <div>🔍</div>
                    <h3>${message}</h3>
                    <p>Try a different search term or category</p>
                </div>
            `);
        } else {
            outfits.forEach(outfit => {
                const cardView = new OutfitCardView({ model: outfit });
                $('#outfit-list').append(cardView.render().el);
            });
        }
    },

    showHome: function() {
        this.showPage('home');
        this.updateNav('home');
        
        // Reset search and filter
        $('#searchInput').val('');
        $('#categoryFilter').val('');
        
        // Show all outfits
        this.outfitListView.render();
    },

    showAdd: function() {
        this.showPage('add');
        this.updateNav('add');
    },

    showFavorites: function() {
        this.showPage('favorites');
        this.updateNav('favorites');
        this.favoritesView.render();
    },

    showAbout: function() {
        this.showPage('about');
        this.updateNav('about');
    },

    showOutfitDetail: function(id) {
        const outfit = this.outfits.get(id);
        if (outfit) {
            this.showOutfitDetailModal(outfit);
        }
    },

    showOutfitDetailModal: function(outfit) {
        this.outfitDetailView.render(outfit);
    },

    showPage: function(pageId) {
        $('.page').removeClass('active');
        $(`#${pageId}-page`).addClass('active');
    },

    updateNav: function(route) {
        $('.nav-link').removeClass('active');
        $(`.nav-link[href="#${route}"]`).addClass('active');
    }
});