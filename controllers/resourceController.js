const Resource = require('../models/Resource');

exports.resource_list = async (req, res, next) => {
    try {
        const list_resources = await Resource.find({}).sort({ title: 1 });
        res.render('resource_list', { title: 'Resource Library', resources: list_resources });
    } catch (err) {
        return next(err);
    }
};
// Display the form to add a new resource (GET)
exports.resource_create_get = (req, res) => {
    res.render('add_resource', { title: 'Add a New Resource' });
};

// Handle saving the new resource to MongoDB (POST)
exports.resource_create_post = async (req, res, next) => {
    try {
        // Create a new instance of the Resource model with form data
        const newResource = new Resource({
            title: req.body.title,
            author: req.body.author,
            type: req.body.type,
            summary: req.body.summary,
            url: req.body.url
        });

        // Save it to the cloud database
        await newResource.save();

        // Send the user back to the home page to see their new resource
        res.redirect('/');
    } catch (err) {
        return next(err);
    }
};