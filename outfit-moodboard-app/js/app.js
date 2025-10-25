// Main Application Entry Point
$(document).ready(function() {
    // Initialize collections and models
    const outfitsCollection = new OutfitCollection();
    const userModel = new UserModel();
    
    // Load user preferences from localStorage
    userModel.fetch();
    
    // Load sample data if collection is empty
    if (outfitsCollection.length === 0) {
        loadSampleData(outfitsCollection);
    }
    
    // Initialize router
    const appRouter = new AppRouter({
        outfits: outfitsCollection,
        user: userModel
    });
    
    // Start Backbone history
    Backbone.history.start();
    
    console.log('Outfit Moodboard App initialized!');
});

// Load sample data for demonstration
function loadSampleData(collection) {
    const sampleOutfits = [
        {
            name: 'Urban Street Style',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            category: 'streetwear',
            description: 'Comfortable and stylish urban outfit perfect for city exploration.',
            isFavorite: true
        },
        {
            name: 'Casual Weekend Look',
            image: 'https://images.unsplash.com/photo-1485231183945-fffde7cb39a1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            category: 'casual',
            description: 'Relaxed and comfortable outfit for weekend activities.',
            isFavorite: false
        },
        {
            name: 'Elegant Evening Attire',
            image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            category: 'formal',
            description: 'Sophisticated outfit for special occasions and evening events.',
            isFavorite: true
        },
        {
            name: 'Active Gym Wear',
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            category: 'gymwear',
            description: 'Performance-focused outfit for workouts and athletic activities.',
            isFavorite: false
        },
        {
            name: 'Retro Vintage Style',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            category: 'vintage',
            description: 'Nostalgic outfit inspired by classic fashion eras.',
            isFavorite: false
        },
        {
            name: 'Minimalist Daily Wear',
            image: 'https://images.unsplash.com/photo-1520006403909-838d6b92c22e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
            category: 'casual',
            description: 'Simple yet stylish outfit for everyday wear.',
            isFavorite: true
        }
    ];
    
    sampleOutfits.forEach(outfit => {
        collection.create(outfit);
    });
    
    console.log('Sample data loaded successfully');
}