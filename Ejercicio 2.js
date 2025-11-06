let multiplicacion = 0;
let bandera = false;
 for(let j = 0; j <= 5; j++)
    {
        for(let j = 1; j <= 10; j++)
            {
                multiplicacion = (5 * j)
                let valor = prompt(`ingrese el resultado de 5 + ${j}`)
                if(valor == multiplicacion)
                    {
                        alert(`imprime el resultado de la ${multiplicacion}`)
                    }
                  else{
                            bandera = true
                            break
                        }  
            }
        if (bandera)
            {
                break
            }       
    }