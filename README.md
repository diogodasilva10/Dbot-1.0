# DBot WhatsApp

Este é um bot simples para enviar mensagens no WhatsApp diariamente às 6:00 para todos os contatos.

## Como usar

1. Instale as dependências: `npm install`
2. Execute o bot: `npm start`
3. Escaneie o QR code no terminal com o WhatsApp no seu celular.
4. O bot aguardará e enviará a mensagem "estão aberto" para todos os contatos às 6:00 todos os dias.

## Dependências

- whatsapp-web.js: Para interagir com o WhatsApp Web
- node-cron: Para agendamento
- qrcode-terminal: Para exibir o QR code

## Avisos

- Enviar mensagens para todos os contatos pode ser considerado spam. Use com responsabilidade.
- Certifique-se de que o WhatsApp Web está autorizado no seu dispositivo.