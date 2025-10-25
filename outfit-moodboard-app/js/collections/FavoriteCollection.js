// Favorite Collection - manages favorite outfits
const FavoriteCollection = Backbone.Collection.extend({
    model: OutfitModel,

    // Initialize with reference to main collection
    initialize: function(models, options) {
        this.outfits = options.outfits;
        this.listenTo(this.outfits, 'change:isFavorite', this.onFavoriteChange);
    },

    // Update when favorite status changes
    onFavoriteChange: function(outfit) {
        if (outfit.get('isFavorite')) {
            this.add(outfit);
        } else {
            this.remove(outfit);
        }
    },

    // Get favorites from main collection
    syncFavorites: function() {
        const favorites = this.outfits.getFavorites();
        this.reset(favorites);
    }
});