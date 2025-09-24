// Nouveau fichier : src/components/OpenAIChat.tsx
import { useState } from "react";

const OPENAI_API_KEY = "sk-..."; // Mets ta clé API OpenAI ici (test uniquement)

const OpenAIChat = () => {
  const [messages, setMessages] = useState([{role:"system",content:"Tu es un assistant."}]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    setLoading(true);
    const newMessages = [...messages, {role:"user",content:input}];
    setMessages(newMessages);
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: newMessages,
      }),
    });
    const data = await response.json();
    const botReply = data.choices?.[0]?.message?.content || "Erreur API";
    setMessages([...newMessages, {role:"assistant",content:botReply}]);
    setInput("");
    setLoading(false);
  };

  return (
    <div>
      <div style={{maxHeight:200,overflowY:"auto",border:"1px solid #eee",padding:10}}>
        {messages.filter(m=>m.role!=="system").map((msg,i)=>(
          <div key={i}><b>{msg.role==="user"?"Moi":"Bot"}:</b> {msg.content}</div>
        ))}
      </div>
      <input value={input} onChange={e=>setInput(e.target.value)} disabled={loading}/>
      <button onClick={sendMessage} disabled={loading||!input}>Envoyer</button>
    </div>
  );
};

export default OpenAIChat;