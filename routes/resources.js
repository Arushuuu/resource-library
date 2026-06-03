const express = require('express');
const router = express.Router();
const resource_controller = require('../controllers/resourceController');

// Home page / Catalog listing
router.get('/', resource_controller.resource_list);

// Add Resource Routes (Note: /create must come BEFORE any /:id routes if you add them later!)
router.get('/create', resource_controller.resource_create_get);
router.post('/create', resource_controller.resource_create_post);

module.exports = router;