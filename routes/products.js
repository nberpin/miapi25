var express= require('express');
const productServices =require ("../services/servicesProducts")

const router =express.Router();

router.get('/', function(req, res){
  const products=productServices.getAllProducts(req,res);
  res.json(products);
});
router.get('/:id', (req, res)=> {
    console.log(req.params);
    res.json({
    'name:':'Teclado',
    'price': 208,
    'category':'technology'
    });
}  );

router.post ('/', function(req,res){
    const body= req.body;
    res.json ({
        ok: true,
        data: body
    });
});

module.exports = router;