// Outfit List View - displays all outfits in a grid
const OutfitListView = Backbone.View.extend({
    el: '#outfit-list',

    initialize: function(options) {
        this.collection = options.collection;
        
        // Re-render when collection changes
        this.listenTo(this.collection, 'add remove change reset', this.render);
        
        this.render();
    },

    render: function() {
        // Clear the container
        this.$el.empty();
        
        // Show empty state if no outfits
        if (this.collection.length === 0) {
            this.$el.html(`
                <div class="empty-state">
                    <div>👕</div>
                    <h3>No outfits yet</h3>
                    <p>Add your first outfit to get started!</p>
                </div>
            `);
            return this;
        }
        
        // Create a card for each outfit
        this.collection.each(function(outfit) {
            const cardView = new OutfitCardView({ model: outfit });
            this.$el.append(cardView.render().el);
            
            // Listen for detail view requests
            this.listenTo(cardView, 'showDetail', this.showOutfitDetail);
        }, this);
        
        return this;
    },

    showOutfitDetail: function(outfit) {
        // Trigger event for router to handle
        Backbone.trigger('showOutfitDetail', outfit);
    }
});