import { series } from './data.js';
import { Serie } from './Serie.js';

const cuerpoTabla: HTMLElement = document.getElementById("series-body")!;
const filaPromedio: HTMLElement = document.getElementById("average-seasons")!;

function mostrarSeries(listaSeries: Serie[]): void {
    let sumaTemporadas: number = 0;
    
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