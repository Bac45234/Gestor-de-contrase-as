const exampleModal = document.getElementById('exampleModal')
if (exampleModal) {
    exampleModal.addEventListener('show.bs.modal', event => {
        const button = event.relatedTarget
        const recipient = button.getAttribute('data-bs-whatever')
        const modalTitle = exampleModal.querySelector('.modal-title')

        modalTitle.textContent = `${recipient}`
    })
}


document.addEventListener('DOMContentLoaded', function () {
    LoadDataTable();
});

function LoadDataTable() {
    $.ajax({
        type: 'POST',
        url: '/loadT',
        success: function (response) {
            $('#TableContainer').html('' + response + '');
        }
    });
}


function PrebNewPass(){
    var tit = document.getElementById('titulo')
    var us = document.getElementById('user')
    var pa = document.getElementById('contra')
    var ur = document.getElementById('urld')
    var not = document.getElementById('nota')
    var btn = document.getElementById('ActionMdl')
    
    tit.value = ""
    us.value = ""
    pa.value = ""
    ur.value = ""
    not.value = ""
    
    btn.onclick = function() {
        NewPass();
    };
}

function GeneratePass() {
    var pass = document.getElementById('contra')

    let caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789[]{},.-;:_+´¨*~¡?|°¬=/\\';
    let resultado = '';

    for (let i = 0; i < 35; i++) {
        let indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        resultado += caracteres.charAt(indiceAleatorio);
    }
    
    pass.value = resultado
}

function ViewPass(pass, se, sn) {
    var contraseñaInput = document.getElementById(pass);
    var See = document.getElementById(se);
    var SeeNt = document.getElementById(sn);
    
    if (contraseñaInput.type === "password") {
        contraseñaInput.type = "text"
        SeeNt.style.display = 'inline'
        See.style.display = 'none'
    } else {
        contraseñaInput.type = "password";
        SeeNt.style.display = 'none'
        See.style.display = 'inline'
    }
}

function NewPass() {
    let Model = document.getElementById("CloseMod")
    var titulo = $('#titulo').val();
    var user = $('#user').val();
    var pass = $('#contra').val();
    var urld = $('#urld').val();
    var nota = $('#nota').val();

    $.ajax({
        type: 'POST',
        url: '/AddT',
        data:
        {
            titulo: titulo,
            user: user,
            pass: pass,
            urld: urld,
            nota: nota,
        },
        success: function () {
            LoadDataTable()

            Model.click()
        }
    });
}


function PrebEdit(id, titulo, user, contra, url, nota) {

    var btn = document.getElementById('ActionMdl')
    var tit = document.getElementById('titulo')
    var us = document.getElementById('user')
    var pa = document.getElementById('contra')
    var ur = document.getElementById('urld')
    var not = document.getElementById('nota')

    tit.value = titulo
    us.value = user
    pa.value = contra
    ur.value = url
    not.value = nota

    btn.onclick = function() {
        Edit(id);
    };
}

function Edit(id){
    let Model = document.getElementById("CloseMod")
    var titulo = $('#titulo').val();
    var user = $('#user').val();
    var pass = $('#contra').val();
    var urld = $('#urld').val();
    var nota = $('#nota').val();

    $.ajax({
        type: 'POST',
        url: '/AlterT',
        data:
        {
            ID: id,
            titulo: titulo,
            user: user,
            pass: pass,
            urld: urld,
            nota: nota,
        },
        success: function () {
            LoadDataTable()

            Model.click()
        }
    });
}


function Delete($id) {
    $.ajax({
        type: 'POST',
        url: '/DeleteT',
        data: { ID: $id },
        success: function () {
            LoadDataTable()
        }
    });
}


function Search() {
    var Filtro = $('#Busqueda').val();

    $.ajax({
        type: 'POST',
        url: '/SearchT',
        data: { Filtro: Filtro },
        success: function (response) {
            $('#TableContainer').html('' + response + '');
        }
    });
}
