// Outfit Model - represents a single outfit
const OutfitModel = Backbone.Model.extend({
    // Default attributes for an outfit
    defaults: {
        name: 'Untitled Outfit',
        image: '',
        category: 'casual',
        description: '',
        isFavorite: false,
        createdAt: new Date()
    },

    // Toggle favorite status
    toggleFavorite: function() {
        this.set('isFavorite', !this.get('isFavorite'));
        return this.save();
    },

    // Initialize with creation date
    initialize: function() {
        if (!this.get('createdAt')) {
            this.set('createdAt', new Date());
        }
    }
});