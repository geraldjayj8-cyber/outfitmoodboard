// Outfit Card View - represents a single outfit card
const OutfitCardView = Backbone.View.extend({
    tagName: 'div',
    className: 'outfit-card',

    events: {
        'click .btn-view': 'showDetail',
        'click .btn-delete': 'deleteOutfit',
        'click .btn-like': 'toggleFavorite'
    },

    initialize: function() {
        // Re-render when model changes
        this.listenTo(this.model, 'change', this.render);
        this.listenTo(this.model, 'destroy', this.remove);
    },

    render: function() {
        // Create HTML for the outfit card
        const template = `
            <img src="${this.model.get('image')}" alt="${this.model.get('name')}" class="outfit-image" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
            <div class="outfit-info">
                <div class="outfit-name">${this.model.get('name')}</div>
                <div class="outfit-category">${this.model.get('category')}</div>
                <div class="outfit-description">${this.model.get('description')}</div>
                <div class="outfit-actions">
                    <button class="btn-like ${this.model.get('isFavorite') ? 'active' : ''}">❤</button>
                    <button class="btn btn-primary btn-view">View Details</button>
                    <button class="btn btn-danger btn-delete">Delete</button>
                </div>
            </div>
        `;
        
        this.$el.html(template);
        return this;
    },

    showDetail: function() {
        // Trigger event to show detail view
        this.trigger('showDetail', this.model);
    },

    deleteOutfit: function() {
        if (confirm('Are you sure you want to delete this outfit?')) {
            this.model.destroy();
        }
    },

    toggleFavorite: function() {
        this.model.toggleFavorite();
    }
});