//document.querySelector('#formulario input[name="Curso"]:checked').value 
let elementos = []
// Todos os valores são strings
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

function getArrayFromLocalStorage(){
	elementos = []
	for(let nome in localStorage){
		if(localStorage.hasOwnProperty(nome)){
			propriedades = localStorage.getItem(nome).split(";")
			elementos.push(new Aluno(nome, propriedades[0], propriedades[1], propriedades[2]))
		}
	}
}

let tabela = document.getElementById("tabelaAlunos")

let formNome = document.getElementById("nome")
let formIdade = document.getElementById("idade")
let formNota = document.getElementById("nota")
let formTabela = document.getElementById("tabelaAlunos")
let formCadastrar = document.getElementById("btnCadastrar")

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
		tabelaLinhaEdit.addEventListener("click", () => editarElemento(i))
		let tabelaLinhaDelete = document.createElement("button")
		tabelaLinhaDelete.textContent = "Deletar"
		tabelaLinhaDelete.addEventListener("click", () => deletarElemento(i))
		tabelaLinhaDelete.style["margin-left"] = "10px"

		let tabelaLinhaNome = document.createElement("td")
		tabelaLinhaNome.innerHTML = elementos[i].nome

		let tabelaLinhaIdade = document.createElement("td")
		tabelaLinhaIdade.innerHTML = elementos[i].idade

		let tabelaLinhaCurso = document.createElement("td")
		if     (elementos[i].curso == "js")  {tabelaLinhaCurso.innerHTML = "JavasCript"}
		else if(elementos[i].curso == "py")  {tabelaLinhaCurso.innerHTML = "Python"}
		else if(elementos[i].curso == "java"){tabelaLinhaCurso.innerHTML = "Java"}
		else                                 {tabelaLinhaCurso.innerHTML = "Não Selecinado"}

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

/****************************
 *  MANIPULAÇÃO DA TABELA   *
 ****************************/

// Retorna true se o elemento é válido
function validarElemento(nome, idade, curso, nota){
	if(nome != "" && localStorage.getItem(nome) !== null){
		alert("Nome já existe na tabela!")
		return false
	}
	if(nome.includes(";")){
		alert("Nome não pode conter ';'!")
		return false
	}
	if(isNaN(idade)){
		alert("Idade inválida, deve ser um número!")
		return false
	}
	// Curso não é editável manualmente
	if(isNaN(nota)){
		alert("Nota inválida, deve ser um número!")
		return false
	}
	if(nota < 0 || nota > 10){
		alert("Nota inválida, deve estar entre 0 e 10 incluso!")
		return false
	}
	return true
}

adicionarElemento = () =>{
	let nome = formNome.value
	let idade = formIdade.value
	let curso = document.getElementById("formulario").elements.Curso.value
	let nota = formNota.value

	if(nome == "" || idade == "" || notaFinal == "") return
	if(!validarElemento(nome, idade, curso, nota)) return
	localStorage.setItem(nome, `${idade};${curso};${nota}`)
	elementos.push(new Aluno(nome, idade, curso, nota))
	console.log(`Novo aluno salvo: ${elementos[elementos.length-1]}`)

	redesenharTabela()
}

editarElemento = (index) =>{
	antigo = elementos[index]
	let nome = formNome.value
	let idade = formIdade.value
	let curso = document.getElementById("formulario").elements.Curso.value
	let notaFinal = formNota.value

	if(nome == "" || idade == "" || notaFinal == "") return
	if(!validarElemento("", idade, curso, notaFinal)) return
	localStorage.removeItem(antigo.nome)
	localStorage.setItem(nome, `${idade};${curso};${notaFinal}`)
	elementos[index] = new Aluno(nome, idade, curso, notaFinal)
	console.log(`Editando entrada na tabela.\nAntigo: ${antigo.toString()}\nNovo: ${elementos[index].toString()}`)
	redesenharTabela()
}

deletarElemento = (index) =>{
	let deletado = elementos.splice(index, 1)
	localStorage.removeItem(deletado[0].nome)
	console.log(`Aviso: deletando esta entrada da tabela:\n${deletado[0].toString()}`)
	redesenharTabela()
}

/****************************
 *    RELATÓRIOS RÁPIDOS    *
 ****************************/
let relatorioSaida = document.getElementById("progOutput")
let relatorioAprovados = document.getElementById("btnAprovados")
let relatorioMedias = document.getElementById("btnMedias")
let relatorioIdades = document.getElementById("btnIdades")
let relatorioAlfabetico = document.getElementById("btnAlfabetico")
let relatorioPorCurso = document.getElementById("btnPorCurso")

function listarAprovados(){
	relatorioSaida.innerHTML = ""
	
	aprovados = elementos.filter(aluno => aluno.isAprovado())
	aprovados.forEach(aluno => {
		relatorioSaida.innerHTML += `${aluno.nome}<br>`
	});
}

function calcularMedia(){
	acumulador = 0
	elementos.forEach(aluno => acumulador += Number(aluno.notaFinal))

	relatorioSaida.innerHTML = `Média das notas: ${acumulador / elementos.length}`
}

function calcularIdades(){
	acumulador = 0
	elementos.forEach(aluno => acumulador += Number(aluno.idade))

	relatorioSaida.innerHTML = `Média das idades: ${acumulador / elementos.length}`
}

function listarAlfabetico(){
	relatorioSaida.innerHTML = ""

	elementos.slice(0).sort((a,b) => {
		if(a.nome < b.nome) return -1
		if(a.nome > b.nome) return 1
		return 0
	}).forEach(aluno => relatorioSaida.innerHTML += `${aluno.nome}<br>`)
}

function calcularPorCurso(){
	let js = elementos.reduce((acc, aluno) =>   {if(aluno.curso == "js")  {return acc+1} return acc}, 0)
	let py = elementos.reduce((acc, aluno) =>   {if(aluno.curso == "py")  {return acc+1} return acc}, 0)
	let java = elementos.reduce((acc, aluno) => {if(aluno.curso == "java"){return acc+1} return acc}, 0)

	relatorioSaida.innerHTML = `JavasCript: ${js} alunos<br>Python: ${py} alunos<br>Java: ${java} alunos`
}

/********************
 *       MAIN       *
 ********************/
formCadastrar.addEventListener("click", () => adicionarElemento())

relatorioAprovados.addEventListener("click", () => listarAprovados())
relatorioMedias.addEventListener("click", () => calcularMedia())
relatorioIdades.addEventListener("click", () => calcularIdades())
relatorioAlfabetico.addEventListener("click", () => listarAlfabetico())
relatorioPorCurso.addEventListener("click", () => calcularPorCurso())

getArrayFromLocalStorage()
redesenharTabela()

/*********************
 *       DEBUG       *
 *********************/

// Dados para debugging gerados por IA, (único uso de IA nesta tarefa)
function directAdd(nome, idade, curso, notaFinal){
	if(!validarElemento(nome, idade, curso, notaFinal)) return
	localStorage.setItem(nome, `${idade};${curso};${notaFinal}`)
	elementos.push(new Aluno(nome, idade, curso, notaFinal))
}

function dnkdados(){
	directAdd("Danilo", 21, "py", 7)
	directAdd("Allann", 22, "java", 10)
	directAdd("Olivia", 34, "py", 7)
	directAdd("Liam", 28, "js", 3)
	directAdd("Emma", 45, "java", 9)
	directAdd("Noah", 19, "py", 1)
	directAdd("Ava", 52, "js", 5)
	directAdd("Ethan", 31, "java", 0)
	directAdd("Sophia", 24, "py", 8)
	directAdd("Mason", 41, "js", 2)
	directAdd("Isabella", 37, "java", 6)
	directAdd("Lucas", 22, "py", 10)
	directAdd("Mia", 29, "js", 4)
	directAdd("Logan", 58, "java", 7)
	directAdd("Charlotte", 26, "py", 3)
	directAdd("Elijah", 33, "js", 9)
	directAdd("Amelia", 47, "java", 1)
	directAdd("James", 20, "py", 5)
	directAdd("Harper", 39, "js", 0)
	directAdd("Benjamin", 55, "java", 8)
	directAdd("Evelyn", 23, "py", 2)
	directAdd("Alexander", 30, "js", 6)

	redesenharTabela()
}
