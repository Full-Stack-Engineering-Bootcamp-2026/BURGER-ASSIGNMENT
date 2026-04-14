

function applyCombo(cart,items,combos){
    let  map = {}
    for(let i=0;i<cart.length;i++){
        let c= cart[i];
        map[c.productId] = (map[c.productId] || 0) + c.qty;

    }
    console.log("combos: "+combos);
    console.log("items : "+items);
    
    

    let actualTotal =0;

    for(let i=0;i<cart.length;i++){
        const c = cart[i];

        const item = items.find(it => Number(it.id) === Number(c.productId));
        actualTotal = actualTotal + item.price * c.qty;

    }


    

    combos.sort((a,b)=>{
        const getSaving = (combo)=>{
            let normal =0;

            const ids = combo.items;

            for(let i=0;i<ids.length;i++){
                const item = items.find(it=> Number(it.id) === Number(ids[i]));
                normal = normal + item.price;
            }

            return normal - combo.price
        }
        return getSaving(b) - getSaving(a);
    })

    let optimizedTotal = actualTotal;
    let appliedCombos = [];

    for(let i=0; i<combos.length;i++){

        const combo = combos[i];
        const ids = combo.items;


        let possible = 10;


        for(let j=0; j<ids.length;j++){

            const id = ids[j];


                if(!map[id] ||  map[id] == 0){             /// purchase product wali id nasel tr
                    possible =0;
                    break;        //current combo impossible
                }
            
                if(map[id] < possible){
                    possible = map[id];          //jiska qty kam hai asper combo we can make.
                }      


        }

            if(possible>0){

                for(let j=0;j<ids.length;j++){
                    map[ids[j]] -= possible;             // combo bangaye hai usko map se noikalo ->qty kam karo
                }

                let normal =0;           /// combo ki acutal price calculate karange

                for(let j=0;j<ids.length;j++){
                    const item = items.find( it => Number(it.id) === Number(ids[j]));    
                    normal += item.price
                }

                const discount  = (normal -combo.price) * possible;              

                optimizedTotal = optimizedTotal-discount;

                

                appliedCombos.push({
                    name: combo.name,
                    count :possible
                });

            }

       

    }

     return {
            actualTotal,
            optimizedTotal,
            appliedCombos
        }




}

module.exports = applyCombo;