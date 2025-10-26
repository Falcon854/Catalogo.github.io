const productos = [
    {
        nombre: 'Grand Theft Auto V',
        description: 'Es una serie de videojuegos de acción y aventura de mundo abierto donde los jugadores asumen el papel de un criminal que completa misiones, realiza actividades delictivas y explora ciudades virtuales.',
        precio: 499.99,
        imagen: 'gta.webp'
    },
    {
        nombre: 'Just Shapes and Beats',
        description: 'Es un videojuego musical de género bullet hell y cooperativo, en el que los jugadores controlan formas de colores para esquivar proyectiles al ritmo de la música. ',
        precio: 499.99,
        imagen: 'jsab.avif'
    },
    {
     nombre: 'Ratchet and clank',
        description: 'Up Your Arsenal es el primer juego de la serie en ofrecer tanto multijugador en línea como para un jugador . ',
        precio: 549.99,
        imagen: 'rc.jpg'
    },
     {
     nombre: 'Guitar hero',
        description: 'es una serie de videojuegos de ritmo en la que los jugadores usan un controlador con forma de guitarra para simular la interpretación de canciones de rock y otros géneros. ',
        precio: 599.99,
        imagen: 'guitar.webp'
    }
];
const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className ='producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}
    function renderizarCatalogo(){
        productos.forEach(producto =>{
            const tarjeta = crearTarjetaProducto(producto);
            catalogo.appendChild(tarjeta);
        });

    }
    window.onload = renderizarCatalogo;