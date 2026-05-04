import { series } from './data.js';
const cuerpoTabla = document.getElementById("series-body");
const filaPromedio = document.getElementById("average-seasons");
function mostrarSeries(listaSeries) {
    let sumaTemporadas = 0;
    listaSeries.forEach((serie) => {
        let fila = document.createElement("tr");
        fila.innerHTML = `
            <td><b>${serie.id}</b></td>
            <td><a href="#" class="link-serie">${serie.name}</a></td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>`;
        cuerpoTabla.appendChild(fila);
        sumaTemporadas += serie.seasons;
    });
    const promedio = sumaTemporadas / listaSeries.length;
    filaPromedio.innerHTML = `Promedio de temporadas: ${promedio.toFixed(0)}`;
}
mostrarSeries(series);
