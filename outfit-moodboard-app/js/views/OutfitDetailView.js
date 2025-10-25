// Outfit Detail View - shows detailed view of a single outfit
const OutfitDetailView = Backbone.View.extend({
    el: '#outfit-detail-modal',

    events: {
        'click #close-detail': 'close',
        'click .btn-like': 'toggleFavorite',
        'click .btn-delete': 'deleteOutfit'
    },

    initialize: function() {
        // Close modal when clicking outside
        this.$el.on('click', (e) => {
            if (e.target === this.el) {
                this.close();
            }
        });
    },

    render: function(model) {
        this.model = model;
        
        const template = `
            <div class="outfit-detail">
                <div class="detail-image">
                    <img src="${model.get('image')}" alt="${model.get('name')}" onerror="this.src='https://via.placeholder.com/500x300?text=Image+Not+Found'">
                </div>
                <div class="detail-info">
                    <h2>${model.get('name')}</h2>
                    <div class="outfit-category">${model.get('category')}</div>
                    <p>${model.get('description')}</p>
                    <div class="outfit-actions">
                        <button class="btn-like ${model.get('isFavorite') ? 'active' : ''}">❤ Favorite</button>
                        <button class="btn btn-danger btn-delete">Delete Outfit</button>
                    </div>
                </div>
            </div>
        `;
        
        $('#outfit-detail-content').html(template);
        this.$el.show();
        
        return this;
    },

    toggleFavorite: function() {
        this.model.toggleFavorite();
        this.render(this.model); // Re-render to update button state
    },

    deleteOutfit: function() {
        if (confirm('Are you sure you want to delete this outfit?')) {
            this.model.destroy();
            this.close();
        }
    },

    close: function() {
        this.$el.hide();
    }
});