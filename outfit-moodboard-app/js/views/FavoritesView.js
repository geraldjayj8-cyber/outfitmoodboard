// Favorites View - displays favorite outfits
const FavoritesView = Backbone.View.extend({
    el: '#favorites-list',

    initialize: function(options) {
        this.collection = options.collection;
        
        // Re-render when collection changes
        this.listenTo(this.collection, 'add remove change reset', this.render);
        
        this.render();
    },

    render: function() {
        this.$el.empty();
        
        const favorites = this.collection.getFavorites();
        
        if (favorites.length === 0) {
            this.$el.html(`
                <div class="empty-state">
                    <div>⭐</div>
                    <h3>No favorites yet</h3>
                    <p>Start liking outfits to see them here!</p>
                </div>
            `);
            return this;
        }
        
        // Create cards for favorite outfits
        favorites.forEach(function(outfit) {
            const cardView = new OutfitCardView({ model: outfit });
            this.$el.append(cardView.render().el);
            
            // Listen for detail view requests
            this.listenTo(cardView, 'showDetail', this.showOutfitDetail);
        }, this);
        
        return this;
    },

    showOutfitDetail: function(outfit) {
        Backbone.trigger('showOutfitDetail', outfit);
    }
});