// Add Outfit View - handles the add outfit form
const AddOutfitView = Backbone.View.extend({
    el: '#add-outfit-form',

    events: {
        'submit': 'addOutfit'
    },

    initialize: function(options) {
        this.collection = options.collection;
    },

    addOutfit: function(e) {
        e.preventDefault();
        
        // Get form values
        const name = $('#outfit-name').val().trim();
        const image = $('#outfit-image').val().trim();
        const category = $('#outfit-category').val();
        const description = $('#outfit-description').val().trim();
        
        // Validate required fields
        if (!name || !image || !category) {
            alert('Please fill in all required fields (Name, Image URL, and Category)');
            return;
        }
        
        // Validate URL format
        try {
            new URL(image);
        } catch (e) {
            alert('Please enter a valid image URL');
            return;
        }
        
        // Create new outfit
        this.collection.create({
            name: name,
            image: image,
            category: category,
            description: description
        }, {
            wait: true, // Wait for server response (in this case, localStorage)
            success: () => {
                // Reset form
                this.el.reset();
                
                // Show success message
                alert('Outfit added successfully!');
                
                // Navigate to home page
                Backbone.history.navigate('home', { trigger: true });
            },
            error: () => {
                alert('Error adding outfit. Please try again.');
            }
        });
    }
});