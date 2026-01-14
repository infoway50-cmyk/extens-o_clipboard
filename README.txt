ClipStash - Smart Clipboard Extension (v2.1)

O ClipStash é uma extensão de produtividade para navegador que atua como um "buffer" inteligente para a sua área de transferência. Ele resolve o problema de perder textos copiados ao copiar algo novo, permitindo gerenciar múltiplos itens e sincronizá-los entre seus dispositivos.

🚀 Funcionalidades Principais

Sincronização na Nuvem: Seus clips são sincronizados automaticamente entre todos os navegadores onde você estiver logado com sua conta (Google Chrome ou Firefox Account).

Histórico Persistente: Armazena os últimos 10 itens copiados, mesmo se você fechar o navegador.

Detecção Inteligente de Tipo: Identifica e etiqueta automaticamente o conteúdo:

🔗 LINK: URLs e endereços de sites.

💻 CODE: Trechos de código de programação.

📄 TXT: Texto comum.

Atalho de Produtividade: Abra a extensão instantaneamente sem usar o mouse.

Gestão Fácil: Copie itens de volta com um clique ou exclua o que não precisa mais.

⌨️ Atalhos de Teclado

Abrir ClipStash: Ctrl+Shift+Y (Windows/Linux) ou Command+Shift+Y (Mac).

🛠️ Instalação Manual (Modo Desenvolvedor)

Google Chrome / Edge / Brave

Baixe ou descompacte a pasta do projeto.

Acesse a página de extensões digitando chrome://extensions na barra de endereços.

Ative o "Modo do desenvolvedor" (chave no canto superior direito).

Clique no botão "Carregar sem compactação".

Selecione a pasta onde estão os arquivos do ClipStash.

Mozilla Firefox

Digite about:debugging na barra de endereços.

No menu lateral esquerdo, clique em "Este Firefox".

Clique no botão "Carregar extensão temporária...".

Navegue até a pasta do projeto e selecione o arquivo manifest.json.

📖 Como Usar

Copiar: Copie qualquer texto, link ou código de uma página normalmente (Ctrl+C).

Salvar: Abra o ClipStash (clique no ícone ou use o atalho) e clique no botão "⬇️ Salvar do Clipboard".

Usar: O item aparecerá na lista. Clique nele a qualquer momento para copiá-lo de volta para sua área de transferência.

Limpar: Use o botão "X" ao lado de um item para removê-lo ou "Limpar Tudo" no rodapé para zerar a lista.

📂 Estrutura do Projeto

manifest.json: Arquivo de configuração principal (Permissões, Atalhos, Versão).

popup.html: Estrutura visual da interface.

style.css: Estilização, layout e design das etiquetas (Badges).

popup.js: Lógica do aplicativo (Sincronização storage.sync, Regex para detecção, manipulação do DOM).

icons/: Pasta contendo os ícones da extensão.

Desenvolvido como parte de um projeto de Mentoria de Engenharia de Software.