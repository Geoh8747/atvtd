const prompt = require("prompt-sync")();
const Livro = require('./Livros');

const livros = [];
let menu = true;

while (menu != false) {

    menu = prompt(
        "=== BIBLIOTECA ===\n" +
        "1 - Cadastrar Livros\n" +
        "2 - Listar Livros\n" +
        "3 - Alterar Livros\n" +
        "4 - Estatísticas\n" +
        "0 - Sair\n"
    );

    if (isNaN(menu)) {
        console.log("Erro: digite apenas números!");
        continue;
    }

    menu = parseInt(menu);

    switch (menu) {
        case 1:
            console.log("=== CADASTRAR LIVRO ===");
            let titulo = prompt("Digite o título: ");
            let autor = prompt("Digite o autor: ");
            let genero = prompt("Digite o gênero: ");
            let anoPub = parseInt(
                prompt("Digite o ano de publicação: ")
            );
            let numPaginas = parseInt(
                prompt("Digite o número de páginas: ")
            );
            let novoLivro = new Livro(titulo, autor, genero, anoPub, numPaginas);

            livros.push(novoLivro);
            console.log("Livro cadastrado com sucesso!");
            break;

        case 2:
            console.log("=== LISTA DE LIVROS ===");
            if (livros.length === 0) {
                console.log("Nenhum livro cadastrado.");
            } 
            else {
                livros.forEach((livro, indice) => {
                    console.log(`${indice} - ${livro.getInfo()}`);
                });

            }
            break;

        case 3:
            console.log("=== ALTERAR LIVRO ===");
            if (livros.length === 0) {
                console.log("Nenhum livro cadastrado.");
            } 
            else {
                livros.forEach((livro, indice) => {
                    console.log(`${indice} - ${livro.getInfo()}`);
                });

                let indice = parseInt(
                    prompt("Digite o índice do livro que deseja alterar: ")
                );

                if (
                    isNaN(indice) ||
                    indice < 0 ||
                    indice >= livros.length
                ) 
                {
                    console.log("Índice inválido.");
                } 
                else {
                    let livro = livros[indice];

                    let novoTitulo = prompt(`Novo título (${livro.titulo}): `
                    );

                    let novoAutor = prompt(`Novo autor (${livro.autor}): `
                    );

                    let novoGenero = prompt(`Novo gênero (${livro.genero}): `);

                    let novoAnoPub = prompt(`Novo ano de publicação (${livro.anoPub}): `);

                    let novoNumPaginas = prompt(`Novo número de páginas (${livro.numPaginas}): `);

                    
                    if (novoTitulo.trim() !== "") {
                        livro.titulo = novoTitulo
                    }

                    if (novoAutor.trim() !== "") {
                        livro.autor = novoAutor
                    }

                    if (novoGenero.trim() !== "") {
                        livro.genero = novoGenero
                    }

                    if (novoAnoPub.trim() !== "") {
                        livro.anoPub = parseInt(novoAnoPub)
                    }

                    if (novoNumPaginas.trim() !== "") {
                        livro.numPaginas = parseInt(novoNumPaginas)
                    }

                    console.log("Livro alterado com sucesso!")
                }
            }
            break

        case 4:
            console.log("=== ESTATÍSTICAS ===")
            if (livros.length === 0) {
                console.log("Nenhum livro cadastrado.")
            }

            else {

                let auxiliar = new Livro()

                let contagemGeneros =
                    auxiliar.contarPorGenero(livros)

                let mediaPaginas =
                    auxiliar.mediaNumPaginas(livros)

                console.log("Quantidade de livros por gênero: ");

                for (let genero in contagemGeneros) {
                    console.log(
                        `${genero}: ${contagemGeneros[genero]}`
                    )
                }

                console.log(`Média de número de páginas: ${mediaPaginas}`)
            }
            break;

        case 0:
            console.log("Encerrando sistema...");
            menu = false;

        default:
            console.log("Opção inválida!");

            break
    }
}