<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="utf-8" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <title>Matrícula - Estágio Probatório 2026</title>
    <script src="https://cdn.tailwindcss.com?plugins=forms,typography"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet" />
    <script>
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        primary: "#4CAF50",
                        secondary: "#2E5090",
                        "background-light": "#F3F4F6",
                        "background-dark": "#111827",
                        "surface-light": "#FFFFFF",
                        "surface-dark": "#1F2937",
                    },
                    fontFamily: {
                        display: ["Inter", "sans-serif"],
                        body: ["Inter", "sans-serif"],
                    },
                },
            },
        };
    </script>
    <style>
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; }
    </style>
</head>

<body class="bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 font-body min-h-screen flex flex-col transition-colors duration-200">

    <!-- Navegação -->
    <nav class="bg-surface-light dark:bg-surface-dark shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center gap-3">
                    <img src="https://estagioprobatorio.free.nf/images/logo.png" alt="Logo" class="h-12 w-auto">
                    <span class="hidden md:block font-bold text-lg text-secondary dark:text-blue-400">Estágio Probatório 2026</span>
                </div>
                <div class="flex items-center gap-4">
                    <button id="theme-toggle" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <span class="material-icons-round dark:hidden">dark_mode</span>
                        <span class="material-icons-round hidden dark:block">light_mode</span>
                    </button>
                    <div class="flex items-center gap-2 border-l border-gray-200 dark:border-gray-700 pl-4">
                        <div id="userAvatar" class="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-xs uppercase">--</div>
                        <span id="userName" class="text-sm font-medium hidden sm:block">Carregando...</span>
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <!-- Conteúdo Principal -->
    <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <!-- Fluxo de Decisão (não encontrado na base) -->
        <div id="decisionFlow" class="hidden max-w-2xl mx-auto py-12 animate-fade-in">
            <div class="bg-white dark:bg-surface-dark rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800 text-center">
                <div class="w-20 h-20 bg-amber-100 dark:bg-amber-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span class="material-icons-round text-amber-600 text-4xl">help_outline</span>
                </div>
                <h2 id="decisionQuestion" class="text-2xl font-bold mb-6 italic text-gray-800 dark:text-gray-100"></h2>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button onclick="handleNoFoundDecision(true)" class="px-12 py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all">SIM</button>
                    <button onclick="handleNoFoundDecision(false)" class="px-12 py-3 bg-gray-200 dark:bg-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all">NÃO</button>
                </div>
                <div id="decisionResponse" class="hidden mt-8 pt-8 border-t border-gray-100 dark:border-gray-800">
                    <div id="responsePositive" class="hidden">
                        <p id="instrucaoSim" class="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed"></p>
                        <a id="linkFormInscricao" href="#" target="_blank" class="inline-flex items-center gap-2 px-8 py-3 bg-secondary text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 transition-colors">
                            PREENCHER FORMULÁRIO <span class="material-icons-round text-sm">open_in_new</span>
                        </a>
                    </div>
                    <div id="responseNegative" class="hidden">
                        <p id="mensagemNao" class="text-gray-600 dark:text-gray-400 bg-red-50 dark:bg-red-900/10 p-5 rounded-xl border border-red-100 dark:border-red-900/30 text-sm leading-relaxed italic"></p>
                        <button onclick="location.reload()" class="mt-6 text-sm font-bold text-secondary hover:underline">Tentar novamente</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Layout de Matrícula -->
        <div id="enrollmentLayout" class="hidden animate-fade-in">

            <!-- Stepper -->
            <div class="mb-10 max-w-2xl mx-auto">
                <div class="relative flex justify-between">
                    <div class="absolute inset-0 flex items-center" aria-hidden="true">
                        <div class="w-full border-t-2 border-gray-200 dark:border-gray-700"></div>
                    </div>
                    <div class="relative flex flex-col items-center">
                        <span class="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-white dark:ring-background-dark">
                            <span class="material-icons-round text-sm">check</span>
                        </span>
                        <span class="mt-2 text-[10px] font-bold text-primary uppercase">Identificação</span>
                    </div>
                    <div class="relative flex flex-col items-center">
                        <span class="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-white ring-4 ring-white dark:ring-background-dark animate-pulse">
                            <span class="text-xs font-bold">2</span>
                        </span>
                        <span class="mt-2 text-[10px] font-bold text-secondary uppercase">Seleção</span>
                    </div>
                    <div class="relative flex flex-col items-center">
                        <span class="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-400 ring-4 ring-white dark:ring-background-dark">
                            <span class="text-xs font-bold">3</span>
                        </span>
                        <span class="mt-2 text-[10px] font-bold text-gray-400 uppercase">Confirmação</span>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <!-- Filtros -->
                <aside class="lg:col-span-1 space-y-6">
                    <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 sticky top-24">
                        <div class="flex items-center justify-between mb-4">
                            <h2 class="font-bold flex items-center gap-2">
                                <span class="material-icons-round text-secondary">tune</span> Filtros
                            </h2>
                            <button onclick="clearFilters()" class="text-xs text-primary font-bold hover:underline uppercase">Limpar</button>
                        </div>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-[10px] font-bold text-gray-500 uppercase mb-2">Pesquisar</label>
                                <input id="searchInput" onkeyup="filterTurmas()" type="text" placeholder="Turma ou código..."
                                    class="w-full rounded-xl border-gray-200 dark:border-gray-700 dark:bg-gray-800 text-sm focus:ring-primary focus:border-primary">
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold text-gray-500 uppercase mb-2">Dia da Semana</label>
                                <div id="dayFilters" class="space-y-2"></div>
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold text-gray-500 uppercase mb-2">Turno</label>
                                <div id="turnoFilters" class="space-y-2"></div>
                            </div>
                        </div>
                    </div>
                </aside>

                <!-- Turmas -->
                <section class="lg:col-span-3">
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <h1 class="text-2xl font-bold">Turmas Disponíveis</h1>
                            <!-- Indicador de padrão: visível apenas quando totalPadroes > 1 -->
                            <p id="padraoIndicador" class="hidden text-xs text-gray-400 mt-1">
                                <span class="material-icons-round text-xs align-middle">school</span>
                                Padrão <span id="padraoAtualNum" class="font-bold"></span> de <span id="padraoTotalNum" class="font-bold"></span> —
                                <span id="padraoComponente" class="font-bold text-secondary dark:text-blue-400"></span>
                                (<span id="padraoTurno"></span>)
                            </p>
                        </div>
                        <span id="turmaCount" class="text-xs font-bold bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700"></span>
                    </div>

                    <div id="loadingState" class="flex flex-col items-center justify-center py-20">
                        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        <p class="mt-4 text-gray-500 font-medium">Buscando turmas disponíveis...</p>
                    </div>

                    <div id="turmasContainer" class="grid grid-cols-1 gap-4 hidden"></div>

                    <div id="noResults" class="hidden flex-col items-center justify-center py-20 text-center animate-fade-in">
                        <span class="material-icons-round text-6xl text-gray-200 mb-4">search_off</span>
                        <h3 class="text-lg font-bold text-gray-800 dark:text-gray-200">Nenhuma turma encontrada</h3>
                        <p class="text-gray-500 max-w-xs mx-auto">Não encontramos turmas que correspondam ao seu componente curricular ou turno de suprimento.</p>
                    </div>
                </section>
            </div>
        </div>

        <!-- Tela de Erro -->
        <div id="errorState" class="hidden max-w-2xl mx-auto py-12 animate-fade-in">
            <div class="bg-white dark:bg-surface-dark rounded-3xl shadow-xl p-8 border border-red-100 dark:border-red-900/30 text-center">
                <div class="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span class="material-icons-round text-red-500 text-4xl">cloud_off</span>
                </div>
                <h2 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">Falha na conexão com o servidor</h2>
                <p id="errorMessage" class="text-sm text-gray-500 dark:text-gray-400 mb-6">Não foi possível se comunicar com o servidor. Verifique sua conexão e tente novamente.</p>
                <button onclick="location.reload()" class="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto">
                    <span class="material-icons-round text-sm">refresh</span> Tentar Novamente
                </button>
            </div>
        </div>
    </main>

    <!-- Barra de Ação Inferior -->
    <div id="actionBar" class="hidden bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-700 p-4 sticky bottom-0 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="text-sm font-medium">
                <span class="text-gray-500">Selecionada:</span>
                <span id="selectedCount" class="font-bold text-primary ml-1">0 / 1</span>
            </div>
            <div class="flex gap-3 w-full sm:w-auto">
                <button onclick="navigateTo(SCRIPT_URL)" class="px-6 py-2.5 rounded-xl border border-gray-300 font-bold hover:bg-gray-50 transition-colors">Sair</button>
                <button id="confirmButton" onclick="openConfirmModal()" disabled
                    class="flex-1 sm:flex-none px-10 py-2.5 bg-primary disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                    CONFIRMAR MATRÍCULA <span class="material-icons-round">arrow_forward</span>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal: Acessibilidade -->
    <div id="confirmModal" class="fixed inset-0 z-50 hidden flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-surface-dark rounded-3xl shadow-2xl max-w-lg w-full p-8 animate-fade-in">
            <div class="text-center mb-6">
                <div class="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span class="material-icons-round text-blue-600 text-3xl">accessibility_new</span>
                </div>
                <h3 class="text-xl font-bold">Acessibilidade</h3>
                <p class="text-sm text-gray-500 mt-1">Informe se necessita de apoios específicos para a formação.</p>
            </div>
            <div class="space-y-5">
                <div>
                    <label class="block text-xs font-bold text-gray-500 uppercase mb-2">Possui necessidades específicas?</label>
                    <select id="acessibilidadeSelect" onchange="toggleAcessibilidadeFields()"
                        class="w-full rounded-xl border-gray-200 dark:border-gray-700 dark:bg-gray-800 text-sm focus:ring-blue-500">
                        <option value="nao">Não, não necessito</option>
                        <option value="sim">Sim, necessito</option>
                    </select>
                </div>
                <div id="acessibilidadeFields" class="hidden space-y-5 p-5 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-3">Tipo de deficiência</label>
                        <div class="grid grid-cols-1 gap-2">
                            <label class="flex items-center gap-3 p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg cursor-pointer">
                                <input type="radio" name="tipoDeficiencia" value="Auditiva/Surdez" class="text-blue-600 focus:ring-blue-500">
                                <span class="text-sm">Auditiva / Surdez</span>
                            </label>
                            <label class="flex items-center gap-3 p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg cursor-pointer">
                                <input type="radio" name="tipoDeficiencia" value="Visual" class="text-blue-600 focus:ring-blue-500">
                                <span class="text-sm">Visual (Cegueira ou Baixa Visão)</span>
                            </label>
                            <label class="flex items-center gap-3 p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg cursor-pointer">
                                <input type="radio" name="tipoDeficiencia" value="Física" class="text-blue-600 focus:ring-blue-500">
                                <span class="text-sm">Física / Motora</span>
                            </label>
                            <label class="flex items-center gap-3 p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg cursor-pointer">
                                <input type="radio" name="tipoDeficiencia" value="Outro" class="text-blue-600 focus:ring-blue-500">
                                <span class="text-sm">Outro:</span>
                                <input type="text" id="outroDeficienciaInput" placeholder="..." class="flex-1 ml-2 border-b border-gray-300 dark:border-gray-600 bg-transparent text-sm focus:outline-none">
                            </label>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-3">Necessidades de apoio</label>
                        <div class="flex flex-wrap gap-2">
                            <label class="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-[10px] cursor-pointer hover:bg-white dark:hover:bg-gray-800">
                                <input type="checkbox" name="necessidades" value="Intérprete de Libras" class="hidden peer">
                                <span class="peer-checked:text-blue-600 peer-checked:font-bold">Intérprete Libras</span>
                            </label>
                            <label class="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-[10px] cursor-pointer hover:bg-white dark:hover:bg-gray-800">
                                <input type="checkbox" name="necessidades" value="Material Ampliado" class="hidden peer">
                                <span class="peer-checked:text-blue-600 peer-checked:font-bold">Material Ampliado</span>
                            </label>
                            <label class="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-[10px] cursor-pointer hover:bg-white dark:hover:bg-gray-800">
                                <input type="checkbox" name="necessidades" value="Leitor de Tela" class="hidden peer">
                                <span class="peer-checked:text-blue-600 peer-checked:font-bold">Apoio p/ Leitor de Tela</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-8 flex gap-3">
                <button onclick="closeConfirmModal()" class="flex-1 px-6 py-3 border border-gray-200 dark:border-gray-700 font-bold rounded-2xl hover:bg-gray-50 transition-colors">Voltar</button>
                <button id="finalConfirmBtn" onclick="submitMatricula()"
                    class="flex-[2] px-6 py-3 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-95">
                    <span id="btnText">FINALIZAR AGORA</span>
                    <div id="btnSpinner" class="hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                </button>
            </div>
        </div>
    </div>

    <!-- Modal: Próximo Padrão -->
    <div id="proximoPadraoModal" class="fixed inset-0 z-50 hidden flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div class="bg-white dark:bg-surface-dark rounded-3xl shadow-2xl max-w-md w-full p-8 animate-fade-in text-center">
            <div class="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span class="material-icons-round text-green-500 text-3xl">check_circle</span>
            </div>
            <h3 class="text-xl font-bold mb-2">Matrícula Realizada!</h3>
            <p class="text-sm text-gray-500 mb-4">
                Padrão <strong id="modalPadraoConcluidoNum"></strong> inscrito com sucesso em
                <strong id="modalTurmaConcluida"></strong>.
            </p>
            <div class="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-100 dark:border-blue-800 mb-6 text-left">
                <p class="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase mb-1">Próximo padrão disponível</p>
                <p id="modalProximoComponente" class="text-lg font-bold text-gray-900 dark:text-white"></p>
                <p id="modalProximoTurno" class="text-sm text-gray-500 mt-0.5"></p>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Deseja realizar a matrícula neste padrão agora?
            </p>
            <div class="flex gap-3">
                <button onclick="irParaComprovante()" class="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-700 font-bold rounded-2xl hover:bg-gray-50 transition-colors text-sm">
                    Ver comprovante
                </button>
                <button onclick="irParaProximoPadrao()" class="flex-[2] px-4 py-3 bg-primary text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 text-sm">
                    <span class="material-icons-round text-sm">arrow_forward</span> Matricular agora
                </button>
            </div>
        </div>
    </div>

    <script>
        const SCRIPT_URL = '<?= scriptUrl ?>';
        let userData = null;
        let allTurmas = [];
        let selectedTurma = null;
        let turmaSelecionadaNome = '';

        // ── Ambiente Apps Script ────────────────────────────────────────────
        function aguardarGoogleScript() {
            return new Promise((resolve, reject) => {
                let tentativas = 0;
                const intervalo = setInterval(() => {
                    tentativas++;
                    if (typeof google !== 'undefined' && google.script && google.script.run) {
                        clearInterval(intervalo);
                        resolve();
                    } else if (tentativas >= 20) {
                        clearInterval(intervalo);
                        reject(new Error('O ambiente do servidor não foi inicializado. Recarregue a página.'));
                    }
                }, 500);
            });
        }

        async function runWithRetry(funcName, ...args) {
            await aguardarGoogleScript();
            const delays = [1500, 3000, 6000, 10000];
            let ultimoErro = null;
            for (let i = 0; i <= delays.length; i++) {
                try {
                    return await new Promise((resolve, reject) => {
                        google.script.run
                            .withSuccessHandler(resolve)
                            .withFailureHandler(reject)
                            [funcName](...args);
                    });
                } catch (error) {
                    ultimoErro = error;
                    console.warn(`Tentativa ${i + 1} falhou para "${funcName}":`, error);
                    if (i < delays.length) await new Promise(r => setTimeout(r, delays[i]));
                }
            }
            throw ultimoErro;
        }

        // Navegação segura dentro do iframe sandboxed do Apps Script
        function navigateTo(url) {
            const a = document.createElement('a');
            a.href = url;
            a.target = '_top';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }

        // ── Inicialização ───────────────────────────────────────────────────
        window.onload = function () {
            initTheme();
            checkEligibility();
        };

        function initTheme() {
            if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
            }
            document.getElementById('theme-toggle').onclick = () => {
                const isDark = document.documentElement.classList.toggle('dark');
                localStorage.theme = isDark ? 'dark' : 'light';
            };
        }

        function showError(mensagem) {
            const ls = document.getElementById('loadingState');
            if (ls) ls.classList.add('hidden');
            document.getElementById('errorMessage').innerText = mensagem;
            document.getElementById('errorState').classList.remove('hidden');
        }

        // ── Elegibilidade ───────────────────────────────────────────────────
        async function checkEligibility() {
            try {
                const res = await runWithRetry('verificarElegibilidade');

                if (res.status === 'JA_MATRICULADO') {
                    navigateTo(SCRIPT_URL + '?page=confirmacao');
                    return;
                }
                if (res.status === 'NAO_ENCONTRADO') {
                    userData = res;
                    document.getElementById('decisionQuestion').innerText = res.pergunta;
                    document.getElementById('decisionFlow').classList.remove('hidden');
                    return;
                }
                if (res.status === 'ELEGIVEL') {
                    userData = res;
                    setupProfile();
                    fetchTurmas();
                    return;
                }
                if (res.status === 'EMAIL_INVALIDO') {
                    alert(res.mensagem);
                    navigateTo(SCRIPT_URL);
                }
            } catch (err) {
                console.error('Erro ao verificar elegibilidade:', err);
                showError('Não foi possível se conectar ao servidor. Isso pode ser causado por instabilidade temporária. Recarregue a página para tentar novamente.');
            }
        }

        function handleNoFoundDecision(isSim) {
            document.getElementById('decisionResponse').classList.remove('hidden');
            if (isSim) {
                document.getElementById('responseNegative').classList.add('hidden');
                document.getElementById('responsePositive').classList.remove('hidden');
                document.getElementById('instrucaoSim').innerText = userData.instrucao_sim;
                document.getElementById('linkFormInscricao').href = userData.link_form;
            } else {
                document.getElementById('responsePositive').classList.add('hidden');
                document.getElementById('responseNegative').classList.remove('hidden');
                document.getElementById('mensagemNao').innerText = userData.mensagem_nao;
            }
        }

        // ── Perfil ──────────────────────────────────────────────────────────
        function setupProfile() {
            document.getElementById('enrollmentLayout').classList.remove('hidden');
            document.getElementById('actionBar').classList.remove('hidden');
            document.getElementById('userAvatar').innerText = userData.nome.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
            document.getElementById('userName').innerText = userData.nome;
            document.getElementById('selectedCount').innerText = '0 / 1';

            // Indicador de padrão: só aparece quando o servidor tem mais de 1 padrão
            if (userData.totalPadroes > 1) {
                const v = userData.vinculos[0];
                document.getElementById('padraoAtualNum').innerText = userData.padraoAtual;
                document.getElementById('padraoTotalNum').innerText = userData.totalPadroes;
                document.getElementById('padraoComponente').innerText = v.DiscNome || v.DiscFuncExeNome || '';
                document.getElementById('padraoTurno').innerText = v.TurnoExeDescricao || '';
                document.getElementById('padraoIndicador').classList.remove('hidden');
            }
        }

        // ── Busca de turmas ─────────────────────────────────────────────────
        async function fetchTurmas() {
            try {
                const turmas = await runWithRetry('buscarTurmasMultiplas', userData.vinculos);
                allTurmas = turmas;
                document.getElementById('loadingState').classList.add('hidden');
                if (turmas.length === 0) {
                    document.getElementById('noResults').classList.remove('hidden');
                } else {
                    document.getElementById('turmasContainer').classList.remove('hidden');
                    buildFilters(turmas);
                    renderTurmas(turmas);
                }
            } catch (err) {
                console.error('Erro ao buscar turmas:', err);
                document.getElementById('loadingState').innerHTML = `
                    <div class="flex flex-col items-center gap-4 p-8 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/30">
                        <span class="material-icons-round text-red-400 text-5xl">cloud_off</span>
                        <p class="text-red-600 dark:text-red-400 font-bold text-center">Erro ao carregar as turmas. Recarregue a página para tentar novamente.</p>
                        <button onclick="location.reload()" class="px-6 py-2 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors flex items-center gap-2">
                            <span class="material-icons-round text-sm">refresh</span> Recarregar
                        </button>
                    </div>`;
                document.getElementById('loadingState').classList.remove('hidden');
            }
        }

        // ── Renderização de cards ────────────────────────────────────────────
        function renderTurmas(turmas) {
            const container = document.getElementById('turmasContainer');
            container.innerHTML = '';
            document.getElementById('turmaCount').innerText = `${turmas.length} turmas`;

            turmas.forEach(t => {
                const isSelected = selectedTurma && t.id_turma === selectedTurma.id_turma;
                const vagas = parseInt(t.vagas);
                const isEsgotada = vagas <= 0;
                const turmaJson = JSON.stringify(t).replace(/'/g, '&apos;');

                const card = document.createElement('div');
                card.className = `animate-fade-in bg-surface-light dark:bg-surface-dark border ${isSelected ? 'border-primary ring-2 ring-primary/20 bg-green-50 dark:bg-green-900/10' : 'border-gray-200 dark:border-gray-700'} rounded-2xl p-6 transition-all hover:shadow-md`;
                card.innerHTML = `
                    <div class="flex justify-between items-start">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">${t.modalidade}</span>
                                <span class="text-[10px] font-bold text-secondary dark:text-blue-400 uppercase tracking-widest">• ${t.ano_formativo}</span>
                            </div>
                            <h3 class="text-lg font-bold text-gray-900 dark:text-white">${t.nome_turma_matricula}</h3>
                            <div class="mt-4 flex flex-wrap gap-4">
                                <div class="flex items-center gap-2 text-xs text-gray-500">
                                    <span class="material-icons-round text-sm">calendar_today</span>
                                    <span>${t.dia_semana || 'A definir'}</span>
                                </div>
                                <div class="flex items-center gap-2 text-xs text-gray-500">
                                    <span class="material-icons-round text-sm">schedule</span>
                                    <span>${t.horario_ini}h</span>
                                </div>
                                <div class="flex items-center gap-2 text-xs font-bold ${vagas < 5 ? 'text-red-500' : 'text-primary'}">
                                    <span class="material-icons-round text-sm">groups</span>
                                    <span>${vagas} vagas restantes</span>
                                </div>
                            </div>
                        </div>
                        <div class="ml-4">
                            ${isSelected
                                ? `<button onclick='toggleSelection(${turmaJson})' class="h-10 w-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/30"><span class="material-icons-round">check</span></button>`
                                : `<button ${isEsgotada || selectedTurma ? 'disabled' : ''} onclick='toggleSelection(${turmaJson})'
                                    class="h-10 w-10 border-2 border-gray-200 dark:border-gray-700 text-gray-400 hover:border-primary hover:text-primary rounded-xl flex items-center justify-center transition-all disabled:opacity-30">
                                    <span class="material-icons-round">add</span>
                                </button>`
                            }
                        </div>
                    </div>`;
                container.appendChild(card);
            });
        }

        function toggleSelection(turma) {
            selectedTurma = (selectedTurma && selectedTurma.id_turma === turma.id_turma) ? null : turma;
            updateUI();
        }

        function updateUI() {
            document.getElementById('selectedCount').innerText = selectedTurma ? '1 / 1' : '0 / 1';
            document.getElementById('confirmButton').disabled = !selectedTurma;
            renderTurmas(getFilteredTurmas());
        }

        // ── Filtros ──────────────────────────────────────────────────────────
        function buildFilters(turmas) {
            const days = [...new Set(turmas.map(t => t.dia_semana))].sort();
            document.getElementById('dayFilters').innerHTML = days.map(d => `
                <label class="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" value="${d}" class="day-cb rounded text-primary focus:ring-primary border-gray-300 dark:bg-gray-800">
                    <span class="text-sm group-hover:text-primary transition-colors">${d}</span>
                </label>`).join('');

            document.getElementById('turnoFilters').innerHTML = ['Matutino', 'Vespertino', 'Noturno'].map(t => `
                <label class="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" value="${t}" class="turno-cb rounded text-primary focus:ring-primary border-gray-300 dark:bg-gray-800">
                    <span class="text-sm group-hover:text-primary transition-colors">${t}</span>
                </label>`).join('');

            document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.onchange = filterTurmas);
        }

        function getFilteredTurmas() {
            const search = document.getElementById('searchInput').value.toLowerCase();
            const selDays = Array.from(document.querySelectorAll('.day-cb:checked')).map(cb => cb.value);
            const selTurnos = Array.from(document.querySelectorAll('.turno-cb:checked')).map(cb => cb.value);
            return allTurmas.filter(t => {
                const name = (t.nome_turma_matricula || '').toLowerCase();
                const matchSearch = !search || name.includes(search) || t.id_turma.toLowerCase().includes(search);
                const matchDay = selDays.length === 0 || selDays.includes(t.dia_semana);
                const hora = parseInt(t.horario_ini.split(':')[0]);
                const turno = hora < 12 ? 'Matutino' : hora < 18 ? 'Vespertino' : 'Noturno';
                const matchTurno = selTurnos.length === 0 || selTurnos.includes(turno);
                return matchSearch && matchDay && matchTurno;
            });
        }

        function filterTurmas() { renderTurmas(getFilteredTurmas()); }

        function clearFilters() {
            document.getElementById('searchInput').value = '';
            document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
            filterTurmas();
        }

        // ── Modais ───────────────────────────────────────────────────────────
        function openConfirmModal() {
            document.getElementById('confirmModal').classList.remove('hidden');
        }

        function closeConfirmModal() {
            document.getElementById('confirmModal').classList.add('hidden');
        }

        function toggleAcessibilidadeFields() {
            const val = document.getElementById('acessibilidadeSelect').value;
            document.getElementById('acessibilidadeFields').classList.toggle('hidden', val === 'nao');
        }

        // ── Envio da matrícula ───────────────────────────────────────────────
        async function submitMatricula() {
            const btn = document.getElementById('finalConfirmBtn');
            const spinner = document.getElementById('btnSpinner');
            const txt = document.getElementById('btnText');

            btn.disabled = true;
            spinner.classList.remove('hidden');
            txt.innerText = 'PROCESSANDO...';

            const aceVal = document.getElementById('acessibilidadeSelect').value;
            let tipoDef = '';
            if (aceVal === 'sim') {
                const radio = document.querySelector('input[name="tipoDeficiencia"]:checked');
                tipoDef = radio ? radio.value : '';
                if (tipoDef === 'Outro') tipoDef = `Outro: ${document.getElementById('outroDeficienciaInput').value}`;
            }

            const acessibilidade = {
                temNecessidade: aceVal.toUpperCase(),
                tipoDeficiencia: tipoDef,
                necessidades: Array.from(document.querySelectorAll('input[name="necessidades"]:checked')).map(cb => cb.value)
            };

            const vinculo = userData.vinculos[0];
            const escolhas = [{
                vinculoOrigem: vinculo.Vinculo,
                modalidadeOrigem: vinculo.modalidade_calc,
                turmaId: selectedTurma.id_turma,
                turmaNome: selectedTurma.nome_turma_matricula,
                codSere: selectedTurma.cod_sere,
                componente: selectedTurma.componente
            }];

            try {
                const res = await runWithRetry('efetivarMatricula', vinculo, escolhas, acessibilidade);

                if (!res.sucesso) {
                    alert('Erro ao efetivar matrícula: ' + res.erro);
                    btn.disabled = false;
                    spinner.classList.add('hidden');
                    txt.innerText = 'FINALIZAR AGORA';
                    return;
                }

                turmaSelecionadaNome = selectedTurma.nome_turma_matricula;
                closeConfirmModal();

                if (userData.temProximo) {
                    // Tem próximo padrão — mostra modal de continuação
                    abrirModalProximoPadrao();
                } else {
                    // Último (ou único) padrão — vai para comprovante
                    navigateTo(SCRIPT_URL + '?page=confirmacao');
                }

            } catch (err) {
                console.error('Erro fatal na matrícula:', err);
                alert('Erro ao processar a matrícula. Verifique sua conexão e tente novamente.');
                btn.disabled = false;
                spinner.classList.add('hidden');
                txt.innerText = 'FINALIZAR AGORA';
            }
        }

        // ── Modal de próximo padrão ──────────────────────────────────────────
        async function abrirModalProximoPadrao() {
            document.getElementById('modalPadraoConcluidoNum').innerText = `${userData.padraoAtual} de ${userData.totalPadroes}`;
            document.getElementById('modalTurmaConcluida').innerText = turmaSelecionadaNome;

            // Busca o próximo padrão pendente para exibir o componente correto
            try {
                const proximo = await runWithRetry('verificarElegibilidade');
                if (proximo.status === 'ELEGIVEL') {
                    const v = proximo.vinculos[0];
                    document.getElementById('modalProximoComponente').innerText = v.DiscNome || v.DiscFuncExeNome || 'Próximo padrão';
                    document.getElementById('modalProximoTurno').innerText = v.TurnoExeDescricao || '';
                } else {
                    // Todos já matriculados — vai direto para comprovante
                    navigateTo(SCRIPT_URL + '?page=confirmacao');
                    return;
                }
            } catch (_) {
                document.getElementById('modalProximoComponente').innerText = 'Próximo padrão disponível';
                document.getElementById('modalProximoTurno').innerText = '';
            }

            document.getElementById('proximoPadraoModal').classList.remove('hidden');
        }

        function irParaProximoPadrao() {
            // Recarrega: o backend retorna o próximo padrão pendente automaticamente
            location.reload();
        }

        function irParaComprovante() {
            navigateTo(SCRIPT_URL + '?page=confirmacao');
        }

    </script>
</body>

</html>