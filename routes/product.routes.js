const express = require("express");
const Product=require('../models/product.model.js')
const router=express.Router()

const {createProducts}=require('../controller/product.controller.js')
const {getProducts}=require('../controller/product.controller.js')
const {getProduct}=require('../controller/product.controller.js')
const {updateProduct}=require('../controller/product.controller.js')
const {deleteProduct}=require('../controller/product.controller.js')

// router.get()
// router.post()
// router.put()
// router.delete()

// create a new product.
router.post('/',createProducts)

// get all the products.
router.get('/',getProducts)

// get product by id.
router.get('/:id',getProduct)

//update you product.
router.put('/:id', updateProduct)

//delete the product:
router.delete('/:id', deleteProduct)

module.exports=router