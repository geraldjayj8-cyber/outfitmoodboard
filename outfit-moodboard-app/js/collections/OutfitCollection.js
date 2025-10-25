// Outfit Collection - manages all outfits
const OutfitCollection = Backbone.Collection.extend({
    model: OutfitModel,
    
    // Use localStorage for data persistence
    localStorage: new Backbone.LocalStorage('OutfitCollection'),

    // Filter outfits by category
    filterByCategory: function(category) {
        if (!category) return this.models;
        return this.filter(function(outfit) {
            return outfit.get('category') === category;
        });
    },

    // Search outfits by name or description
    searchByName: function(query) {
        if (!query) return this.models;
        const lowerQuery = query.toLowerCase();
        return this.filter(function(outfit) {
            return outfit.get('name').toLowerCase().includes(lowerQuery) ||
                   outfit.get('description').toLowerCase().includes(lowerQuery);
        });
    },

    // Get favorite outfits
    getFavorites: function() {
        return this.filter(function(outfit) {
            return outfit.get('isFavorite');
        });
    },

    // Get outfits by category for statistics
    getByCategory: function() {
        return this.groupBy('category');
    }
});