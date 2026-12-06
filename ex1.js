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

/****************************
 *  MANIPULAÇÃO DA TABELA   *
 ****************************/

adicionarElemento = () =>{
	let nome = formNome.value
	let idade = formIdade.value
	let curso = document.getElementById("formulario").elements.Curso.value
	let nota = formNota.value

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
	elementos[index] = new Aluno(nome, idade, curso, notaFinal)
	console.log(`Editando entrada na tabela.\nAntigo: ${antigo.toString()}\nNovo: ${elementos[index].toString()}`)
	redesenharTabela()
}

deletarElemento = (index) =>{
	let deletado = elementos.splice(index, 1)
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
	elementos.forEach(aluno => acumulador += aluno.notaFinal)

	relatorioSaida.innerHTML = `Média das notas: ${acumulador / elementos.length}`
}

function calcularIdades(){
	acumulador = 0
	elementos.forEach(aluno => acumulador += aluno.idade)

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

redesenharTabela()

/*********************
 *       DEBUG       *
 *********************/

// Dados para debugging gerados por IA, (único uso de IA nesta tarefa)
function dnkdados(){
	elementos.push(new Aluno("Danilo", 21, "py", 7))
	elementos.push(new Aluno("Allann", 22, "java", 10))
	elementos.push(new Aluno("Olivia", 34, "py", 7))
	elementos.push(new Aluno("Liam", 28, "js", 3))
	elementos.push(new Aluno("Emma", 45, "java", 9))
	elementos.push(new Aluno("Noah", 19, "py", 1))
	elementos.push(new Aluno("Ava", 52, "js", 5))
	elementos.push(new Aluno("Ethan", 31, "java", 0))
	elementos.push(new Aluno("Sophia", 24, "py", 8))
	elementos.push(new Aluno("Mason", 41, "js", 2))
	elementos.push(new Aluno("Isabella", 37, "java", 6))
	elementos.push(new Aluno("Lucas", 22, "py", 10))
	elementos.push(new Aluno("Mia", 29, "js", 4))
	elementos.push(new Aluno("Logan", 58, "java", 7))
	elementos.push(new Aluno("Charlotte", 26, "py", 3))
	elementos.push(new Aluno("Elijah", 33, "js", 9))
	elementos.push(new Aluno("Amelia", 47, "java", 1))
	elementos.push(new Aluno("James", 20, "py", 5))
	elementos.push(new Aluno("Harper", 39, "js", 0))
	elementos.push(new Aluno("Benjamin", 55, "java", 8))
	elementos.push(new Aluno("Evelyn", 23, "py", 2))
	elementos.push(new Aluno("Alexander", 30, "js", 6))

	redesenharTabela()
}
