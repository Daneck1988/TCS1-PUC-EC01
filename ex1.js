//document.querySelector('#formulario input[name="Curso"]:checked').value 
let elementos = []
let tabela = document.getElementById("tabelaAlunos")

let formNome = document.getElementById("nome")
let formIdade = document.getElementById("idade")
let formNota = document.getElementById("nota")
let formTabela = document.getElementById("tabelaAlunos")

function redesenharTabela(){
	let tabelaContent = document.createElement("tbody")

	let tabelaHeader = document.createElement("tr")
	tabelaHeader.innerHTML = "<th></th>\n<th>Nome</th>\n<th>Idade</th>\n<th>Curso</th>\n<th>Nota</th>"
	tabelaContent.appendChild(tabelaHeader)

	for(let i = 0; i < elementos.length; i++){
		let tabelaLinha = document.createElement("tr")

		let tabelaLinhaBotoes = document.createElement("td")
		let tabelaLinhaEdit = document.createElement("button")
		tabelaLinhaEdit.textContent = "Editar"
		tabelaLinhaEdit.addEventListener("click", () => {editarElemento(i)})
		let tabelaLinhaDelete = document.createElement("button")
		tabelaLinhaDelete.textContent = "Deletar"
		tabelaLinhaDelete.addEventListener("click", () => {deletarElemento(i)})

		let tabelaLinhaNome = document.createElement("td")
		tabelaLinhaNome.innerHTML = elementos[i][0]

		let tabelaLinhaIdade = document.createElement("td")
		tabelaLinhaIdade.innerHTML = elementos[i][1]

		let tabelaLinhaCurso = document.createElement("td")
		if     (elementos[i][2] == "js")  {tabelaLinhaCurso.innerHTML = "JavasCript"}
		else if(elementos[i][2] == "py")  {tabelaLinhaCurso.innerHTML = "Python"}
		else if(elementos[i][2] == "java"){tabelaLinhaCurso.innerHTML = "Java"}
		else                              {tabelaLinhaCurso.innerHTML = "Não Selecinado"}

		let tabelaLinhaNota = document.createElement("td")
		tabelaLinhaNota.innerHTML = elementos[i][3]

		tabelaLinhaBotoes.appendChild(tabelaLinhaEdit)
		tabelaLinhaBotoes.appendChild(tabelaLinhaDelete)

		tabelaLinha.appendChild(tabelaLinhaBotoes)
		tabelaLinha.appendChild(tabelaLinhaNome)
		tabelaLinha.appendChild(tabelaLinhaIdade)
		tabelaLinha.appendChild(tabelaLinhaCurso)
		tabelaLinha.appendChild(tabelaLinhaNota)

		tabelaContent.appendChild(tabelaLinha)
	}

	tabela.innerHTML = ""
	tabela.appendChild(tabelaContent)
}

function adicionarElemento(){
	let nome = formNome.value
	let idade = formIdade.value
	let curso = document.getElementById("formulario").elements.Curso.value
	let nota = formNota.value

	elementos.push([nome, idade, curso, nota])

	redesenharTabela()
}

function editarElemento(index){
	elementos[index][0] = formNome.value
	elementos[index][1] = formIdade.value
	elementos[index][2] = document.getElementById("formulario").elements.Curso.value
	elementos[index][3] = formNota.value
	redesenharTabela()
}

function deletarElemento(index){
	elementos.splice(index, 1)
	redesenharTabela()
}

// Autorun
redesenharTabela()
