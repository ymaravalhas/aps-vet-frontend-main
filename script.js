// Este script será usado tanto pela página de login quanto pela de cadastro.

// --- LÓGICA PARA A PÁGINA DE LOGIN ---

// Primeiro, tentamos encontrar o formulário de login na página.
const loginForm = document.getElementById('login-form');

// Se o formulário de login existir nesta página, adicionamos a lógica a ele.
if (loginForm) {
    loginForm.addEventListener('submit', async function(event) {
        // Impede que a página recarregue ao enviar o formulário, que é o comportamento padrão.
        event.preventDefault();

        // Pega os elementos dos campos de email e senha pelos seus IDs.
        const emailInput = document.getElementById('login-email');
        const passwordInput = document.getElementById('login-password');

        // Pega os valores (o que o usuário digitou) dentro dos campos.
        const email = emailInput.value;
        const password = passwordInput.value;

        /* Por enquanto, vamos apenas mostrar os dados no console para teste.
        console.log("Tentativa de Login com:");
        console.log("Email:", email);
        console.log("Senha:", password);
        
        // Futuramente, aqui será o código para enviar os dados para o back-end Java.
        alert('Dados de login capturados! Verifique o console.');*/

        const mensagemFeedback = document.getElementById('mensagem-feedback');
        // Por enquanto, vamos apenas mostrar os dados no console para teste.
        const dadosLogin = {
            email: email,
            senha: password
        };

        try {
            const response = await fetch('http://localhost:8082/api/auth/login', { // Lembrar de ajustar a porta, caso necessário
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dadosLogin)
            });

            const textoResposta = await response.text();

             if (response.ok) {
                // MUDANÇA AQUI: Em vez de alert(), mudamos o texto e a cor do parágrafo
                mensagemFeedback.style.color = 'green';
                mensagemFeedback.innerText = textoResposta;

                // ===== BLOCO DE CÓDIGO PARA DIRECIONAR O LOGIN AO DASHBOARD =====
                setTimeout(() => {
                    window.location.href = 'dashboard.html'; 
                }, 1500); // 1500 milissegundos = 1,5 segundos
                // ===========================================
            } else {
                // MUDANÇA AQUI: Também para a mensagem de erro
                mensagemFeedback.style.color = 'red';
                mensagemFeedback.innerText = textoResposta;
            }
        } catch (error) {
            // MUDANÇA AQUI: Também para o erro de conexão
            mensagemFeedback.style.color = 'red';
            mensagemFeedback.innerText = 'Erro de conexão';
        }
    });
}

// --- LÓGICA PARA A PÁGINA DE CADASTRO ---

// Tentamos encontrar o formulário de cadastro na página.
const signupForm = document.getElementById('signup-form');

// Se o formulário de cadastro existir, adicionamos a lógica a ele.
if (signupForm) {
    signupForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Pega os valores de cada campo do formulário de cadastro.
        const firstName = document.getElementById('signup-firstname').value;
        const lastName = document.getElementById('signup-lastname').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        // Mostra todos os dados no console para teste.
        console.log("Tentativa de Cadastro com:");
        console.log("Primeiro nome:", firstName);
        console.log("Sobrenome:", lastName);
        console.log("Email:", email);
        console.log("Senha:", password);

        // Futuramente, aqui será o código para enviar os dados para o back-end Java.
        alert('Dados de cadastro capturados! Verifique o console.');
    });
}