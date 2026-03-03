let prod = ['coracao', 'figado', 'rim', 'cerebro', 'pulmao']

console.log(prod)

prod.forEach((a) => {
    let A = a.split('')
    if(A[0] == 'a'){
        console.log(a)
    }
})