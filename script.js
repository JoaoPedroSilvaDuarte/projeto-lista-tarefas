// 1. Pegamos os elementos do HTML que precisamos mapear
const formulario = document.getElementById('formuTarefa');
const inputTarefa = document.getElementById('tarefaUsu');
const listaUl = document.getElementById('listaTarefas');

// 2. Ouvimos o momento em que o usuário envia o formulário (clica no botão Enviar ou aperta Enter)
formulario.addEventListener('submit', function(event) {
    // Evita que a página recarregue e limpe os dados
    event.preventDefault();

    // 3. Capturamos o valor (texto) que o usuário digitou e limpamos espaços extras
    const textoTarefa = inputTarefa.value.trim();

    // Se o usuário não digitou nada (ou apenas espaços), paramos o código aqui
    if (textoTarefa === "") return;

    // 4. Criamos um novo elemento de lista (<li>) na memória do computador
    const novaLi = document.createElement('li');
    
    // Colocamos o texto da tarefa dentro dessa nova <li> junto com um botão de excluir
    novaLi.innerHTML = `
        <span>${textoTarefa}</span>
        <button class="botao-excluir">Excluir</button>
    `;

    // 5. Adicionamos a funcionalidade de REMOVER ao clicar no botão "Excluir"
    const botaoExcluir = novaLi.querySelector('.botao-excluir');
    botaoExcluir.addEventListener('click', function() {
        novaLi.remove(); // Remove essa linha (li) específica da tela
    });

    // 6. [BÔNUS]: Adiciona funcionalidade de "riscar" a tarefa se clicar no texto dela (marcar como feita)
    const textoSpan = novaLi.querySelector('span');
    textoSpan.addEventListener('click', function() {
        // Alterna uma classe visual. Você pode estilizar no CSS para riscar o texto.
        textoSpan.style.textDecoration = textoSpan.style.textDecoration === 'line-through' ? 'none' : 'line-through';
        textoSpan.style.opacity = textoSpan.style.opacity === '0.5' ? '1' : '0.5';
    });

    // 7. Anexamos a nova <li> criada dentro da nossa lista principal (<ul>)
    listaUl.appendChild(novaLi);

    // 8. Limpamos a caixa de texto para o usuário digitar a próxima tarefa
    inputTarefa.value = "";
    inputTarefa.focus(); // Coloca o cursor piscando de volta no input
});