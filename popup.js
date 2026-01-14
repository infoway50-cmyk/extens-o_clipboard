document.addEventListener('DOMContentLoaded', () => {
    const btnSave = document.getElementById('btn-save');
    const btnClear = document.getElementById('btn-clear');
    const clipList = document.getElementById('clip-list');
    const statusMsg = document.getElementById('status-msg');

    let clips = [];

    // 1. CARREGAR DADOS (storage.sync)
    // Usa a sincronização da conta do navegador
    chrome.storage.sync.get(['clips'], (result) => {
        if (result.clips) {
            clips = result.clips;
        }
        renderClips();
    });

    // 2. SALVAR DO CLIPBOARD
    btnSave.addEventListener('click', async () => {
        try {
            const text = await navigator.clipboard.readText();
            
            // Valida se não está vazio
            if (!text || !text.trim()) {
                showStatus("Vazio!", "error");
                return;
            }
            
            // Valida duplicatas no topo
            if (clips.length > 0 && clips[0] === text) {
                showStatus("Já existe!", "info");
                return;
            }

            clips.unshift(text);
            
            // Limite de 10 itens
            if (clips.length > 10) clips.pop(); 

            saveAndRender();
            showStatus("Salvo!", "success");
        } catch (err) {
            console.error(err);
            showStatus("Erro/Permissão", "error");
        }
    });

    // 3. LIMPAR TUDO
    btnClear.addEventListener('click', () => {
        clips = [];
        saveAndRender();
        showStatus("Limpo!", "info");
    });

    // --- FUNÇÕES AUXILIARES ---

    function deleteClip(index) {
        clips.splice(index, 1);
        saveAndRender();
    }

    function detectType(text) {
        if (/^https?:\/\//i.test(text.trim())) return 'link';
        if (/[{};]/.test(text) || /<\/?[a-z][\s\S]*>/i.test(text) || /(const|let|var|function|=>|import|class)/.test(text)) return 'code';
        return 'text';
    }

    function saveAndRender() {
        chrome.storage.sync.set({ clips: clips }, renderClips);
    }

    // RENDERIZAÇÃO SEGURA (Sem innerHTML para evitar alertas da loja)
    function renderClips() {
        // Limpa a lista removendo os nós filhos (mais seguro que innerHTML = '')
        while (clipList.firstChild) {
            clipList.removeChild(clipList.firstChild);
        }

        if (clips.length === 0) {
            const emptyLi = document.createElement('li');
            emptyLi.className = 'empty-state';
            emptyLi.textContent = 'Nenhum item salvo ainda.';
            clipList.appendChild(emptyLi);
            return;
        }

        clips.forEach((text, index) => {
            const li = document.createElement('li');
            li.className = 'clip-item';
            
            // 1. Criar a Etiqueta (Badge)
            const type = detectType(text);
            const badgeSpan = document.createElement('span');
            badgeSpan.className = `badge ${type}`;
            badgeSpan.textContent = type.toUpperCase(); // LINK, CODE, TXT

            // 2. Criar o Texto do Clip (textContent protege contra XSS)
            const contentSpan = document.createElement('span');
            contentSpan.textContent = text; 

            // 3. Container do Texto (Agrupa Badge + Texto)
            const textContainer = document.createElement('span');
            textContainer.className = 'clip-text';
            textContainer.appendChild(badgeSpan);
            // Pequeno espaço visual entre badge e texto
            textContainer.appendChild(document.createTextNode(' '));
            textContainer.appendChild(contentSpan);

            // 4. Botão de Deletar
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '×'; // Caractere visual de multiplicação
            deleteBtn.title = "Apagar item";
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Impede que o clique no X copie o texto
                deleteClip(index);
            });

            // Montar o item completo
            li.addEventListener('click', () => copyToClipboard(text, li));
            li.appendChild(textContainer);
            li.appendChild(deleteBtn);
            clipList.appendChild(li);
        });
    }

    function copyToClipboard(text, element) {
        navigator.clipboard.writeText(text).then(() => {
            showStatus("Copiado!", "success");
            element.style.borderColor = "#2ecc71";
            setTimeout(() => element.style.borderColor = "#ddd", 300);
        });
    }

    function showStatus(msg, type) {
        statusMsg.textContent = msg;
        if (type === 'error') statusMsg.style.color = '#e74c3c';
        else if (type === 'success') statusMsg.style.color = '#2ecc71';
        else statusMsg.style.color = '#bdc3c7';

        setTimeout(() => {
            statusMsg.textContent = "Pronto";
            statusMsg.style.color = 'rgba(255,255,255,0.7)';
        }, 2000);
    }
});