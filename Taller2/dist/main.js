import { series } from './data.js';
// Seleccionamos los elementos del HTML
let seriesTable = document.getElementById("series-body");
let averageRow = document.getElementById("average-seasons");
let detailCard = document.getElementById("serie-detail");
function showDetail(serie) {
    detailCard.innerHTML = `
        <div class="card">
          <img class="card-img-top" src="${serie.image}">
          <div class="card-body">
            <h5 class="card-title"><b>${serie.name}</b></h5>
            <p class="card-text">${serie.description}</p>
            <a href="${serie.link}" target="_blank">${serie.link}</a>
          </div>
        </div>`;
}
function renderSeries(seriesList) {
    let totalSeasons = 0;
    seriesList.forEach((serie) => {
        let trElement = document.createElement("tr");
        trElement.innerHTML = `
            <td><b>${serie.id}</b></td>
            <td><a href="javascript:void(0)" id="serie-link-${serie.id}" style="text-decoration: none;">${serie.name}</a></td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>`;
        seriesTable.appendChild(trElement);
        totalSeasons += serie.seasons;
        const link = document.getElementById(`serie-link-${serie.id}`);
        link.onclick = () => showDetail(serie);
    });
    const average = totalSeasons / seriesList.length;
    averageRow.innerHTML = `Seasons average: ${average}`;
}
renderSeries(series);
