
let dulcesRepartidos = 0;

for (let i = 1; i <= 10; i++) {
    let ninoActual = i;
    
    let respuesta = prompt(`¿El niño ${ninoActual} ya tiene un dulce? (Escribe S para Sí, N para No):`).toLowerCase();
    
    if (respuesta === 's') {
       
        console.log(`Niño ${ninoActual} Respuesta 'S'. Se salta el reparto.`);
        continue; 
    }
     
    console.log(`[Niño ${ninoActual} Dándole un dulce.`);
    dulcesRepartidos++;
}

console.log(`Total de dulces repartidos: ${dulcesRepartidos}.`);


