# 🍕 DBot WhatsApp - Guia de Instalação

## O que é?
Um bot automático que envia mensagens para seus contatos salvos no WhatsApp Business **todos os dias às 18:00 (6:00 PM)**.

---

## 📋 Requisitos

- **Node.js** instalado no PC ([Download aqui](https://nodejs.org/))
- **WhatsApp Business** instalado no celular
- Contatos salvos na agenda do WhatsApp

---

## 🚀 Passo a Passo de Instalação

### 1️⃣ Preparar o Computador

Se ainda não tem Node.js:
1. Baixe do [nodejs.org](https://nodejs.org/)
2. Instale na versão **LTS** (Long Term Support)
3. Abra o terminal (PowerShell) e teste:
   ```bash
   node --version
   npm --version
   ```

### 2️⃣ Extrair os Arquivos

1. Descompacte a pasta `DBot 1.0` em um local seguro (ex: Desktop ou Documentos)
2. Abra o PowerShell nessa pasta

### 3️⃣ Instalar Dependências

No terminal, execute:
```bash
npm install
```

Aguarde até aparecer:
```
added 185 packages...
```

### 4️⃣ Iniciar o Bot

Execute:
```bash
npm start
```

Você verá um **QR code** no terminal. Não feche!

### 5️⃣ Autenticar no WhatsApp

1. Abra o **WhatsApp Business** no celular
2. Clique em **⋮ (três pontos) > WhatsApp Web**
3. Clique em **Vincular um dispositivo**
4. Aponte a câmera para o **QR code** no terminal
5. Aguarde a conexão

Quando conectar, aparecer:
```
✅ Cliente WhatsApp está pronto!
```

---

## ⏰ Como Funciona

- **Horário**: Todos os dias às **18:00 (6:00 PM)**
- **Destinatários**: Todos os contatos salvos no WhatsApp
- **Mensagem**: Mensagem promocional da Pizzaria do Baiano com link
- **Frequência**: Automático, 100% do tempo

---

## 📝 Mensagem Enviada

```
🚨🍕 *Atenção, galera!* 🍕🚨 
A *Pizzaria do Baiano* já abriu as portas! 🔥 
Vem matar aquela vontade de pizza quentinha, saborosa e feita com capricho! 😋 
📍 Esperamos você! 
📲 Faça já o seu pedido ou venha nos visitar! 
*Qualidade, sabor e aquele atendimento que só o Baiano tem!* 😎🍕

🔗 Peça agora: https://pizzariadobaiano.pedido.app.br/
```

---

## ⚙️ Editar Horário ou Mensagem

Abra o arquivo `index.js` com um editor de texto (Notepad, VS Code, etc)

### Alterar Horário:
Procure por `cron.schedule('0 18 * * *'` 

- `18` = hora (0-23)
- `0` = minuto

**Exemplos:**
- `'0 6 * * *'` = 6:00 AM
- `'0 12 * * *'` = 12:00 PM (meio-dia)
- `'0 20 * * *'` = 8:00 PM

### Alterar Mensagem:
Procure pela variável `const mensagem = ...` e edite o texto.

Depois, salve e reinicie o bot com `npm start`

---

## 🛑 Como Parar o Bot

Pressione no terminal:
```
Ctrl + C
```

---

## 🔔 Importante

- ⚠️ **Deixe o PC ligado**: O bot precisa ficar rodando 24/7
- ⚠️ **WhatsApp Web ativo**: Não saia do "WhatsApp Web" no celular
- ⚠️ **Seja responsável**: Enviar apenas para contatos que esperam receber

---

## ❓ Problemas Comuns

### "npm: comando não encontrado"
→ Node.js não foi instalado ou não está no PATH. Reinstale Node.js

### "QR code não aparece"
→ A conexão está lenta. Aguarde alguns segundos ou reinicie com `npm start`

### "Mensagem não foi enviada"
→ Verifique se você tem contatos salvos no WhatsApp
→ Certifique-se de estar conectado ao "WhatsApp Web"

### "WhatsApp desconectou"
→ Volte em WhatsApp Business > WhatsApp Web > Vincule novamente
→ Reinicie o bot com `npm start`

---

## 📞 Suporte

Se encontrar problemas, verifique:
1. Se Node.js está instalado (`node --version`)
2. Se os arquivos estão completos (index.js, package.json)
3. Se a pasta de Documentos foi desbloqueada (antivírus?)
4. Se o WhatsApp Web está autenticado

---

**Versão:** 1.0  
**Última atualização:** 22 de Março de 2026  
**Desenvolvido para:** Pizzaria do Baiano 🍕