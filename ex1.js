//document.querySelector('#formulario input[name="Curso"]:checked').value 
let elementos = []
function Aluno(nome, idade, curso, notaFinal){
	this.nome = nome
	this.idade = idade
	this.curso = curso
	this.notaFinal = notaFinal

	this.isAprovado = function(){
		if(this.notaFinal >= 7) return true
		return false
	}

	this.toString = function(){
		return `Nome: ${this.nome}, Idade: ${this.idade}, Curso: ${this.curso}, Nota: ${this.notaFinal}`
	}
}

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
		tabelaLinhaNome.innerHTML = elementos[i].nome

		let tabelaLinhaIdade = document.createElement("td")
		tabelaLinhaIdade.innerHTML = elementos[i].idade

		let tabelaLinhaCurso = document.createElement("td")
		if     (elementos[i].curso == "js")  {tabelaLinhaCurso.innerHTML = "JavasCript"}
		else if(elementos[i].curso == "py")  {tabelaLinhaCurso.innerHTML = "Python"}
		else if(elementos[i].curso == "java"){tabelaLinhaCurso.innerHTML = "Java"}
		else                              {tabelaLinhaCurso.innerHTML = "Não Selecinado"}

		let tabelaLinhaNota = document.createElement("td")
		tabelaLinhaNota.innerHTML = elementos[i].notaFinal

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

	elementos.push(new Aluno(nome, idade, curso, nota))

	redesenharTabela()
}

function editarElemento(index){
	elementos[index].nome = formNome.value
	elementos[index].idade = formIdade.value
	elementos[index].curso = document.getElementById("formulario").elements.Curso.value
	elementos[index].notaFinal = formNota.value
	redesenharTabela()
}

function deletarElemento(index){
	elementos.splice(index, 1)
	redesenharTabela()
}

// Autorun
redesenharTabela()
