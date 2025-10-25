// User Model - represents the current user
const UserModel = Backbone.Model.extend({
    defaults: {
        username: 'Fashion Lover',
        theme: 'light',
        favorites: []
    },

    // Toggle theme between light and dark
    toggleTheme: function() {
        const currentTheme = this.get('theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.set('theme', newTheme);
        return this.save();
    },

    // Add outfit to favorites
    addFavorite: function(outfitId) {
        const favorites = this.get('favorites');
        if (!favorites.includes(outfitId)) {
            favorites.push(outfitId);
            this.set('favorites', favorites);
            return this.save();
        }
    },

    // Remove outfit from favorites
    removeFavorite: function(outfitId) {
        const favorites = this.get('favorites');
        const index = favorites.indexOf(outfitId);
        if (index > -1) {
            favorites.splice(index, 1);
            this.set('favorites', favorites);
            return this.save();
        }
    }
});