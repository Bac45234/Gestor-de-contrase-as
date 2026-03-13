const express = require("express")
const app = express()
app.use(express.static("view/index.html"))

app.use(express.json())
app.use(express.urlencoded({ extended: false }))


const mysql = require("mysql")
let conn = mysql.createConnection({
    host: "localhost",
    database: "keys",
    user: "root",
    password: ""
})

conn.connect((err) => {
    if (err) throw err
    console.log('la conexion funciona')
})


app.get("/loadT", function (req, res) {
    conn.query('Select * From datos ORDER BY ID DESC', (err, rows) => {
        var tabla = "<table class='table'>    <thead class='table-dark'>   <tr>  <th>Titulo</th> <th>User Name</th> <th>Contraseña</th> <th>URL</th> <th>Nota</th> <th>Acciones</th>  </tr>   </thead><tbody>";
        if (err) throw err

        var Filas = rows.length;
        var titulo = ""
        var AcF
        for (var f = 0; f < Filas; f++) {
            AcF = rows[f];

            if(AcF.url == ""){titulo = "<td>" + AcF.titulo + "</td>"}else{titulo = "<td><a href='"+AcF.url+"'>"+AcF.titulo+"</a></td>"}

            tabla += "<tr>";
            tabla += titulo;
            tabla += "<td>" + AcF.username + "</td>";
            tabla += "<td><input type='password' id='vlp"+f+"' style='border-color: transparent; background-color: transparent; width: 85%;' value='"+AcF.contrasena+"' disabled><span style='color: #2e8652; cursor: pointer;' onclick='ViewPass(\"vlp"+f+"\",\"se"+f+"\",\"sent"+f+"\")'><i id='se"+f+"' class='bi bi-eye-fill'></i><i id='sent"+f+"'class='bi bi-eye-slash-fill' style='display: none;'></i></span></td>";
            tabla += "<td>" + AcF.url + "</td>";
            tabla += "<td>" + AcF.nota + "</td>";
            tabla += "<td><button class='btn' type='button' data-bs-toggle='modal' data-bs-target='#exampleModal' data-bs-whatever='Editar contraseña' onclick='PrebEdit(" + AcF.ID + ", \"" + AcF.titulo + "\", \"" + AcF.username + "\", \"" + AcF.contrasena + "\", \"" + AcF.url + "\", \"" + AcF.nota + "\");'><i class='bi bi-pen-fill'></i></button><button class='btn' type='button' onclick='Delete(" + AcF.ID + ");'><i class='bi bi-x-circle'></i></button></td>";
            tabla += "</tr>";
        }
        tabla += "</tbody></tabla>";
        res.send(tabla)
    })
})


app.post("/AddT", function (req, res) {
    const dato = req.body;

    let titulo = dato.titulo
    let user = dato.user
    let pass = dato.pass
    let urld = dato.urld
    let nota = dato.nota

    conn.query("INSERT INTO `datos`(`titulo`, `username`, `contrasena`, `url`, `nota`) VALUES ('" + titulo + "','" + user + "','" + pass + "','" + urld + "','" + nota + "')", (err) => {
        if (err) throw err
    })

    res.send("Done")
})


app.post("/AlterT", function (req, res) {
    const dato = req.body;

    let id = dato.ID
    let titulo = dato.titulo
    let user = dato.user
    let pass = dato.pass
    let urld = dato.urld
    let nota = dato.nota

    conn.query("UPDATE `datos` SET `titulo`='"+titulo+"',`username`='"+user+"',`contrasena`='"+pass+"',`url`='"+urld+"',`nota`='"+nota+"' WHERE `ID`="+id+"", (err) => {
        if (err) throw err
    })

    res.send("Done")
})


app.post("/DeleteT", function (req, res) {
    const dato = req.body;

    let ID = dato.ID

    conn.query("DELETE FROM `datos` WHERE ID=" + ID, (err) => {
        if (err) throw err
    })

    res.send("Done")
})


app.post("/SearchT", function (req, res) {
    const dato = req.body;

    let filtro = dato.Filtro

    var query = "SELECT * FROM `datos` WHERE `ID` LIKE '%" + filtro + "%' or `titulo` LIKE '%" + filtro + "%' or  `username` LIKE '%" + filtro + "%' or `contrasena` LIKE '%" + filtro + "%' or `url` LIKE '%" + filtro + "%' or `nota` LIKE '%" + filtro + "%'"
    conn.query(query, (err, rows) => {
        var tabla = "<table class='table'>    <thead class='table-dark'>   <tr>  <th>Titulo</th> <th>User Name</th> <th>Contraseña</th> <th>URL</th> <th>Nota</th> <th>Acciones</th>  </tr>   </thead><tbody style='cursor:pointer'>";
        if (err) throw err

        var Filas = rows.length;
        var titulo = ""
        var AcF
        for (var f = 0; f < Filas; f++) {
            AcF = rows[f];

            if(AcF.url == ""){titulo = "<td>" + AcF.titulo + "</td>"}else{titulo = "<td><a href='"+AcF.url+"'>"+AcF.titulo+"</a></td>"}

            tabla += "<tr>";
            tabla += titulo;
            tabla += "<td>" + AcF.username + "</td>";
            tabla += "<td><input type='password' id='vlp"+f+"' style='border-color: transparent; background-color: transparent; width: 85%;' value='"+AcF.contrasena+"' disabled><span style='color: #2e8652; cursor: pointer;' onclick='ViewPass(\"vlp"+f+"\",\"se"+f+"\",\"sent"+f+"\")'><i id='se"+f+"' class='bi bi-eye-fill'></i><i id='sent"+f+"'class='bi bi-eye-slash-fill' style='display: none;'></i></span></td>";
            tabla += "<td>" + AcF.url + "</td>";
            tabla += "<td>" + AcF.nota + "</td>";
            tabla += "<td><button class='btn' type='button' data-bs-toggle='modal' data-bs-target='#exampleModal' data-bs-whatever='Editar contraseña' onclick='PrebEdit(" + AcF.ID + ", \"" + AcF.titulo + "\", \"" + AcF.username + "\", \"" + AcF.contrasena + "\", \"" + AcF.url + "\", \"" + AcF.nota + "\");'><i class='bi bi-pen-fill'></i></button><button class='btn' type='button' onclick='Delete(" + AcF.ID + ");'><i class='bi bi-x-circle'></i></button></td>";
            tabla += "</tr>";
        }
        tabla += "</tbody></tabla>";
        res.send(tabla)
    })
})



app.listen(3001, function () {
    console.log("Create serve link: http://localhost:3001")
})