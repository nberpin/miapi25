var express= require('express');
const faker= require('faker');

const router =express.Router();

router.get('/', function(req, res){
    const products =[];
    const {size}=req.query;
    const limit = 5;
    for (let index=0; index<limit; index++){
        products.push({
            name: faker.commerce.productName(),
            price: parseInt(faker.commerce.price(),10),
            image: faker.image.imageUrl()

        })
    }
    res.json(products);

}
);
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