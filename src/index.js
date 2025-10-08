import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/main.css';
import Swal from 'sweetalert2';
const normalizar_cadena=(s)=>{
  return s.toLowerCase().replace(/[^a-z]/g, '');
}
const comprobar_palindromo=(s)=>{
    const cadena = normalizar_cadena(s);//recibe la cadena 
    if (cadena.length === 0) {
        return false;
    }
    //Inicializa dos punteros: i al principio (primer carácter) y j al final (último carácter).
    let i = 0;
    let j = cadena.length - 1;
    //avanza mientras el puntero izquierdo esté antes que el derecho. 
    // Cuando se cruzan (i >= j) ya recorrio toda la cadena.
    while (i < j) {
        /* Compara el carácter en la posición i con el de la posición j. 
        Si son distintos, la función sale inmediatamente retornando false (no es palíndromo).*/
        if (cadena[i] !== cadena[j]) return false;
        //Si los caracteres son iguales, avanza i hacia la derecha y j hacia la izquierda 
        // para comparar el siguiente par.
        i++;
        j--;
    }
    return true;//todos los pares coinciden
}
document.getElementById('btn_comprobar').addEventListener('click', () => {
    const frase = document.getElementById('text').value;//recibe lo que escribiste
        if (!frase.trim()) {//compruba si esta vacio
        Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Escribe algo primero',
            });
        return;
        }
        const palindromo = comprobar_palindromo(frase);
        if (!normalizar_cadena(frase).length) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Por favor, escribe solo letras',
            });
        } else if (palindromo) {
            Swal.fire({
                icon: 'success',
                title: 'Bien',
                text: 'Correcto!! Es un palindromo',
            });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'No es un palindromo, Intenta de nuevo',
            });
        }
    });

    document.getElementById('btn_limpiar').addEventListener('click', () => {
    document.getElementById('text').value = '';
    document.getElementById('result').textContent = '';
});