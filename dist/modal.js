

function voucher(){  
  swal({
    title: "TARIFAS Wi-Fi",
    html: 'yes',
    text: "<div id='contenidoTab'>" +
    "<table id='elementoTbody'  class='container columna flex text-center' >"+
  "<tbody >"+
       "<tr>"+
           '<td class=rotate rowspan=4><span>$5.00</span></td>'+
           "<td class='rotate' rowspan='4'><span></span><span></span></td>"+
           "<td style='font-weight: bold ; font-size: 16px;  color:#00c300;' colspan='4'>CONEXION DE:</td>"+
        "</tr>"+

      "<tr>"+
          "<td style='width: 100%; font-weight: bold; font-size: 18px; color:#111;' ><u>30 minutos</u></td>"+
      "</tr>"+
      "<tr>"+
          "<td style='font-weight: bold; font-size: 12px; color:#000000;'> data-unlimited</td>"+
      "</tr>"+
   "</tbody>"+
"</table>"+
"</div>"+

      "<!--div id='contenidoBox'>"+
        "<div id='elementoBox' class='box' style='background-image:url(../img/plain.jpg)'>"+
  		 "<div class='form1'>"+
         "<div style='font-size:12px;font-weight: bold;'>PIN de autenticación:<br><br></div>"+
		 "<div class='user'></div>"+
		 "</div>"+
		 "<div class='form2'>"+
		 "<div class='user'>5rxcnzys</div>"+
		 "</div>"+
		 "<div class='form3' >$5.00</div>"+
		 "<div class='form4' >Login: matcoffe.com</div>"+
		 "<div  class='form5' >TIEMPO:<a>30Minute</a></div>"+
		 "<div class='form6' >VÁLIDO: 00:30Hours</div>"+
		 "<div class='form7' >VELOCIDAD: Ilimitado </div>"+
		 "<div class='kanan'>"+
	   "<!--div class='qrcode' id='5rxcnzys'></div-->"+
      "<canvas class='qrcode' id='5rxcnzys' >" +

      /* jQuery(function(){jQuery('#5rxcnzys').qrcode(
        {
            "render": 'canvas',
            "size": 110,
            "minVersion": 5,
            "maxVersion": 5,
            "ecLevel": 'L',
            "mode": 0,
            "text": "http://matcoffe.com/login?username=5rxcnzys&password=5rxcnzys",
            "quiet": 0,
            
        }
    
    ); }) +*/

      "</canvas>"+
	     "</div>" +  
        "</div>"+
   " </div>"+

    "<div id='Clonado'></div-->"
}) 

 const datosAPI = [
    { precio: "$5.00", tiempo: "30Minute" },
    { precio: "$10.00", tiempo: "01Hours" },
    { precio: "$15.00", tiempo: "02Hours" },
    { precio: "$25.00", tiempo: "12Hours" }
  ];
  // Elemento original que se va a clonar
  const elementOriginal = document.getElementById("contenidoBox");
  // Contenedor donde se agregarán los elementos clonados
  const contenedor = document.getElementById("Clonado");

  // Bucle para clonar y modificar
  datosAPI.forEach(dato => {
    // Clonar el elemento
    const elementoClonado = elementOriginal.cloneNode(true);

    // Cambiar el texto
    const parrafo = elementoClonado.querySelector('.form3');
    parrafo.textContent = dato.precio;

    // Cambiar la imagen
    const temp = elementoClonado.querySelector('.form5');
    temp.textContent ="Tiempo:" + dato.tiempo; // Opcional: actualizar el atributo alt

    // Agregar el elemento clonado al contenedor
    contenedor.appendChild(elementoClonado);
    
  });

// Eliminar el elemento original
  elementOriginal.remove(); 
     




}

const typed = new Typed('.typed', {
	strings: [
		'<i>MatCoffe 5G</i>',
        '<i>MatCoffe ))360((</i>',
		'<i>MatCoffe ))60((</i>',
	],

	//stringsElement: '#cadenas-texto', // ID del elemento que contiene cadenas de texto a mostrar.
	typeSpeed: 80, // Velocidad en mlisegundos para poner una letra,
	startDelay: 300, // Tiempo de retraso en iniciar la animacion. Aplica tambien cuando termina y vuelve a iniciar,
	backSpeed: 75, // Velocidad en milisegundos para borrrar una letra,
	smartBackspace: true, // Eliminar solamente las palabras que sean nuevas en una cadena de texto.
	shuffle: false, // Alterar el orden en el que escribe las palabras.
	backDelay: 1500, // Tiempo de espera despues de que termina de escribir una palabra.
	loop: true, // Repetir el array de strings
	loopCount: false, // Cantidad de veces a repetir el array.  false = infinite
	showCursor: true, // Mostrar cursor palpitanto
	cursorChar: '|', // Caracter para el cursor
	contentType: 'html', // 'html' o 'null' para texto sin formato
});

function verpass() {
var input=document.getElementById('Nombre1');
var eye1 = document.getElementById('Eye1');
var eye2 = document.getElementById('Eye2');
	if (input.type==="password") {
		input.type="text";
		eye1.style.display="block";
		eye2.style.display="none";
	} else {
		input.type="password";
		eye1.style.display="none";
		eye2.style.display="block";
	}
}
