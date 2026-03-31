// ===================================
// BOT DE ENVIO DE MENSAGENS WHATSAPP
// Pizzaria do Baiano - Versão 1.0
// ===================================

// Importar bibliotecas necessárias
const { Client } = require('whatsapp-web.js');      // Cliente WhatsApp Web
const qrcode = require('qrcode-terminal');          // Gerar QR code no terminal
const cron = require('node-cron');                  // Agendador de tarefas

// Criar instância do cliente WhatsApp
const client = new Client();

// ===================================
// EVENTO: QR Code Gerado
// ===================================
// Executado quando o QR code é gerado para autenticação
client.on('qr', (qr) => {
    // Exibir o QR code no terminal (tamanho pequeno)
    qrcode.generate(qr, { small: true });
});

// ===================================
// EVENTO: Cliente Pronto
// ===================================
// Executado após a autenticação bem-sucedida
client.on('ready', () => {
    console.log('✅ Cliente WhatsApp está pronto!');
    console.log('📝 Para testar enviar mensagens AGORA, digite em outro terminal:');
    console.log('   node -e "require(\'./index.js\'); setTimeout(async () => { const m = require(\'./index.js\'); }, 2000)"');
    console.log('');

    // Agendar envio automático de mensagens
    // Formato cron: '0 18 * * *' = todos os dias às 18:00 (6:00 PM)
    cron.schedule('0 18 * * *', async () => {
        console.log('⏰ Horário de envio! Enviando mensagens às 18:00...');
        await enviarMensagemParaContatos();
    });

    // Também agendar para 9:00 AM (opcional)
    console.log('⏰ Agendamento: Mensagens serão enviadas diariamente às 18:00');
});

// Inicializar o cliente (conectar ao WhatsApp Web)
client.initialize();

// ===================================
// EVENTO: Mensagem Recebida (para testes)
// ===================================
// Responder com comando especial para testar
client.on('message', async (msg) => {
    if (msg.type === 'chat') {
        // Se receber "!enviar" do admin, envia mensagens
        if (msg.body === '!enviar' && msg.from === msg.from) { // simplificado, pode adicionar validação de número
            console.log('📤 Comando de teste recebido! Enviando mensagens...');
            await enviarMensagemParaContatos();
        }
    }
});

// ===================================
// FUNÇÃO: Enviar Mensagem para Contatos
// ===================================
async function enviarMensagemParaContatos() {
    try {
        console.log('🔄 Iniciando processo de envio de mensagens...');
        
        // Obter lista de todos os contatos
        const contacts = await client.getContacts();
        console.log(`📊 Total de contatos encontrados: ${contacts.length}`);
        
        // Filtrar apenas contatos salvos (isMyContact) e excluir grupos
        const contatosSalvos = contacts.filter(contact => contact.isMyContact && !contact.isGroup);
        console.log(`✅ Contatos salvos (não-grupos): ${contatosSalvos.length}`);

        // Se não tiver contatos, alertar
        if (contatosSalvos.length === 0) {
            console.error('⚠️  AVISO: Nenhum contato salvo encontrado!');
            console.error('   - Certifique-se de ter contatos salvos no WhatsApp');
            console.error('   - Use WhatsApp Business (não o WhatsApp comum)');
            return;
        }

        // Mensagem a ser enviada para a Pizzaria do Baiano
        const mensagem = '🚨🍕 *Atenção, galera!* 🍕🚨  A *Pizzaria do Baiano* já abriu as portas! 🔥 Vem matar aquela vontade de pizza quentinha, saborosa e feita com capricho! 😋  📍 Esperamos você! 📲 Faça já o seu pedido ou venha nos visitar!  *Qualidade, sabor e aquele atendimento que só o Baiano tem!* 😎🍕\n\n🔗 Peça agora: https://pizzariadobaiano.pedido.app.br/';

        console.log(`📱 Iniciando envio para ${contatosSalvos.length} contatos...`);
        
        let enviadas = 0;
        let erros = 0;

        // Enviar mensagem para cada contato
        for (let i = 0; i < contatosSalvos.length; i++) {
            const contato = contatosSalvos[i];
            
            try {
                // Enviar mensagem
                await client.sendMessage(contato.id._serialized, mensagem);
                enviadas++;
                console.log(`✔️  (${i + 1}/${contatosSalvos.length}) Mensagem enviada para ${contato.name || contato.pushname || contato.id._serialized}`);
                
                // Delay de 2 segundos entre mensagens para evitar bloqueio do WhatsApp
                if (i < contatosSalvos.length - 1) {
                    await new Promise(resolve => setTimeout(resolve, 2000));
                }
            } catch (erro) {
                erros++;
                console.error(`❌ Erro ao enviar para ${contato.name || contato.pushname}: ${erro.message}`);
            }
        }

        console.log(`\n✅ RESUMO DO ENVIO:`);
        console.log(`   ✔️  Enviadas: ${enviadas}`);
        console.log(`   ❌ Erros: ${erros}`);
        console.log(`   📊 Total: ${enviadas + erros}`);

        // ===================================
        // NOTIFICAÇÃO FINAL: Todas as mensagens enviadas
        // ===================================
        console.log('\n🎉 ===========================================');
        console.log('🎉 TODAS AS MENSAGENS FORAM PROCESSADAS!');
        console.log('🎉 ===========================================');
        console.log('📅 Próximo envio automático: Amanhã às 18:00');
        console.log('💡 Para enviar novamente agora: Envie "!enviar" em qualquer chat');
        console.log('===============================================\n');

    } catch (error) {
        // Capturar e exibir erros
        console.error('❌ ERRO CRÍTICO ao enviar mensagens:');
        console.error(error);
        console.error('\n📋 Possíveis causas:');
        console.error('   1. Sessão WhatsApp expirada - escaneie o QR code novamente');
        console.error('   2. Nenhum contato salvo disponível');
        console.error('   3. Problema de conexão com a internet');
        console.error('   4. WhatsApp bloqueado por envios em massa recentes');
    }
}