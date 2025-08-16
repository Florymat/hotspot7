

function voucher(){  
  swal({
    title: "TARIFAS Wi-Fi",
    html: 'yes',
    text: 
    "<div id='contenidoTab'>"+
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

      jQuery(function(){jQuery('#5rxcnzys').qrcode(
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
    
    ); }) +

      "</canvas>"+
	     "</div>" +  
        "</div>"+
   " </div>"+

    "<div id='Clonado'></div-->"
}) 

 const datosAPI = [
    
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
 // elementOriginal.remove(); 
    

}


 
