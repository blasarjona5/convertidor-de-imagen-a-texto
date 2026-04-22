const archivo = document.getElementById("archivo");
const preview = document.getElementById("imagenPrevisualizacion");
const btnDetectar = document.getElementById("btnDetectar");
const textoDetectado = document.getElementById("textoDetectado");
const tabla = document.querySelector("#tablaProductos tbody");



archivo.addEventListener("change", ()=>{

const file = archivo.files[0];

if(!file) return;

preview.src = URL.createObjectURL(file);

});



function agregarFila(codigo="",descripcion="",cantidad=""){

const fila = document.createElement("tr");

fila.innerHTML = `
<td contenteditable="true">${codigo}</td>
<td contenteditable="true">${descripcion}</td>
<td contenteditable="true">${cantidad}</td>
`;

tabla.appendChild(fila);

}



document.getElementById("agregarFila").addEventListener("click",()=>{

agregarFila();

});



btnDetectar.addEventListener("click", async ()=>{

const file = archivo.files[0];

if(!file){

alert("Seleccione una imagen");

return;

}

textoDetectado.innerText="Procesando...";

const { data } = await Tesseract.recognize(
file,
"spa"
);

textoDetectado.innerText = data.text;

const lineas = data.text.split("\n");

lineas.forEach(l=>{

const match = l.match(/(\d{4,})\s+(.*)\s+(\d+)/);

if(match){

agregarFila(match[1],match[2],match[3]);

}

});

});



document.getElementById("btnGuardarExcel").addEventListener("click",()=>{

let datos=[];

datos.push(["Codigo","Descripcion","Cantidad"]);

const filas = tabla.querySelectorAll("tr");

filas.forEach(f=>{

const celdas=f.querySelectorAll("td");

datos.push([
celdas[0].innerText,
celdas[1].innerText,
celdas[2].innerText
]);

});

const hoja = XLSX.utils.aoa_to_sheet(datos);

const libro = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(libro,hoja,"Remito");

XLSX.writeFile(libro,"remito.xlsx");

});