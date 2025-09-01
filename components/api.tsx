//Variável typeScript com o endereço da API
const API_URL: string = "https://receitasapi-b-2025.vercel.app";

// Função para listar todas as receitas
export async function listarReceitas(): Promise<any> {
    const response = await fetch(`${API_URL}/receitas`);
    return response.json();
}

// Função para buscar uma receita pelo ID
export async function buscarReceita(id: string): Promise<any> {
    const response = await fetch(`${API_URL}/receitas/${id}`);
    return response.json();
}

// Função para adicionar uma nova receita
export async function criarReceita(receita: any): Promise<any> {
    const response = await fetch(`${API_URL}/receitas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(receita),
    });
    return response.json();
}